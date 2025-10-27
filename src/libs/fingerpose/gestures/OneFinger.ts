import * as fp from 'fingerpose';

// describe victory gesture ✌️
const oneFingerDescription = new fp.GestureDescription('one_finger');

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
oneFingerDescription.addCurl(fp.Finger.Middle, fp.FingerCurl.FullCurl, 1.0);
oneFingerDescription.addCurl(fp.Finger.Middle, fp.FingerCurl.HalfCurl, 0.9);

// ring:
oneFingerDescription.addCurl(fp.Finger.Ring, fp.FingerCurl.FullCurl, 1.0);
oneFingerDescription.addCurl(fp.Finger.Ring, fp.FingerCurl.HalfCurl, 0.9);

// pinky:
oneFingerDescription.addCurl(fp.Finger.Pinky, fp.FingerCurl.FullCurl, 1.0);
oneFingerDescription.addCurl(fp.Finger.Pinky, fp.FingerCurl.HalfCurl, 0.9);

export default oneFingerDescription;
