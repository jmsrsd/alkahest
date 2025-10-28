import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async function ({ request }) {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return new Response(
    JSON.stringify({
      emailUnregistered: true,
    }),
  );
};
