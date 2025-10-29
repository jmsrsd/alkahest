import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async function ({ request }) {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  try {
    const payload = await request.json();

    if (!!payload.link) {
      const link: string = payload.link;

      if (link === `admin@email.com` || link === 'applicant@email.com') {
        return new Response(
          JSON.stringify({
            linkSent: true,
            role: link.includes('applicant') ? 'applicant' : 'admin'
          }),
        );
      }
    }

    if (!!payload.email) {
      const [email, password]: string[] = payload.email;

      if (email === 'admin@email.com' && password === 'admin1234') {
        return new Response(
          JSON.stringify({
            role: 'admin',
          }),
        );
      }

      if (email === 'applicant@email.com' && password === 'applicant1234') {
        return new Response(
          JSON.stringify({
            role: 'applicant',
          }),
        );
      }

      return new Response(
        JSON.stringify({
          invalidCredentials: true,
        }),
      );
    }
  } catch (e) {
    return new Response(
      JSON.stringify({
        invalidRequest: true,
      }),
    );
  }

  return new Response(
    JSON.stringify({
      emailUnregistered: true,
    }),
  );
};
