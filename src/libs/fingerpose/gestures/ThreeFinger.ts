import * as fp from 'fingerpose';

// describe victory gesture ✌️
const oneFingerDescription = new fp.GestureDescription('three_finger');

// thumb:
oneFingerDescription.addDirection(
  fp.Finger.Thumb,
  fp.FingerDirection.VerticalUp,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Thumb,
  fp.FingerDirection.DiagonalUpLeft,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Thumb,
  fp.FingerDirection.DiagonalUpRight,
  1.0,
);

// index:
oneFingerDescription.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
oneFingerDescription.addDirection(
  fp.Finger.Index,
  fp.FingerDirection.VerticalUp,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Index,
  fp.FingerDirection.DiagonalUpLeft,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Index,
  fp.FingerDirection.DiagonalUpRight,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Index,
  fp.FingerDirection.HorizontalLeft,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Index,
  fp.FingerDirection.HorizontalRight,
  1.0,
);

// middle:
oneFingerDescription.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
oneFingerDescription.addDirection(
  fp.Finger.Middle,
  fp.FingerDirection.VerticalUp,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Middle,
  fp.FingerDirection.DiagonalUpLeft,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Middle,
  fp.FingerDirection.DiagonalUpRight,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Middle,
  fp.FingerDirection.HorizontalLeft,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Middle,
  fp.FingerDirection.HorizontalRight,
  1.0,
);

// ring:
oneFingerDescription.addCurl(fp.Finger.Ring, fp.FingerCurl.NoCurl, 1.0);
oneFingerDescription.addDirection(
  fp.Finger.Ring,
  fp.FingerDirection.VerticalUp,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Ring,
  fp.FingerDirection.DiagonalUpLeft,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Ring,
  fp.FingerDirection.DiagonalUpRight,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Ring,
  fp.FingerDirection.HorizontalLeft,
  1.0,
);
oneFingerDescription.addDirection(
  fp.Finger.Ring,
  fp.FingerDirection.HorizontalRight,
  1.0,
);

// pinky:
oneFingerDescription.addCurl(fp.Finger.Pinky, fp.FingerCurl.FullCurl, 1.0);
oneFingerDescription.addCurl(fp.Finger.Pinky, fp.FingerCurl.HalfCurl, 0.9);

export default oneFingerDescription;
