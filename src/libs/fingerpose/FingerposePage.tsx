// import * as handpose from '@tensorflow-models/handpose';
// import tfModule from '@tensorflow/tfjs';
import Typography from '@mui/material/Typography';
import * as fp from 'fingerpose';
import React from 'react';
import Webcam from 'react-webcam';

import Layout from '../common/Layout';
import CallMeGesture from './gestures/CallMe';
import LoveYouGesture from './gestures/LoveYou';
import MiddleFingerGesture from './gestures/MiddleFinger';
import OKSignGesture from './gestures/OKSign';
import OneFingerGesture from './gestures/OneFinger';
import PinchedFingerGesture from './gestures/PinchedFinger';
import PinchedHandGesture from './gestures/PinchedHand';
import PointDownGesture from './gestures/PointDown';
import PointLeftGesture from './gestures/PointLeft';
import PointRightGesture from './gestures/PointRight';
import RaisedFistGesture from './gestures/RaisedFist';
import RaisedHandGesture from './gestures/RaisedHand';
import RockOnGesture from './gestures/RockOn';
import ThreeFingerGesture from './gestures/ThreeFinger';
import ThumbsDownGesture from './gestures/ThumbsDown';
import call_me from './img/call_me.png';
import love_you from './img/love_you.png';
import middle_finger from './img/middle_finger.png';
import ok_sign from './img/ok_sign.png';
import pinched_finger from './img/pinched_finger.png';
import pinched_hand from './img/pinched_hand.png';
import point_down from './img/point_down.png';
import point_left from './img/point_left.png';
import point_right from './img/point_right.png';
import point_up from './img/point_up.png';
import raised_fist from './img/raised_fist.png';
import raised_hand from './img/raised_hand.png';
import rock_on from './img/rock_on.png';
import thumbs_down from './img/thumbs_down.png';
import thumbs_up from './img/thumbs_up.png';
import victory from './img/victory.png';
import { drawHand } from './utils.js';

export default function FingerposePage() {
  const webcamRef = React.useRef<Webcam>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  const [emoji, setEmoji] = React.useState<string | null>(null);
  const [isReady, setIsReady] = React.useState(false); // New state for loading

  const images = {
    thumbs_up: thumbs_up,
    victory: victory,
    thumbs_down: thumbs_down,
    middle_finger: middle_finger,
    ok_sign: ok_sign,
    pinched_finger: pinched_finger,
    pinched_hand: pinched_hand,
    raised_hand: raised_hand,
    love_you: love_you,
    rock_on: rock_on,
    call_me: call_me,
    point_up: point_up,
    point_down: point_down,
    point_left: point_left,
    point_right: point_right,
    raised_fist: raised_fist,
    one_finger: point_up,
    three_finger: rock_on,
  };

  async function detect(net: any, fp: any) {
    if (
      typeof webcamRef.current !== 'undefined' &&
      webcamRef.current != null &&
      webcamRef.current?.video?.readyState === 4
    ) {
      // get video properties
      const video = webcamRef.current.video;
      const videoWidth = webcamRef.current.video.videoWidth;
      const videoHeight = webcamRef.current.video.videoHeight;
      // set video width and height
      webcamRef.current.video.width = videoWidth;
      webcamRef.current.video.height = videoHeight;
      // set canvas width and height
      //
      if (!!canvasRef.current) {
        canvasRef.current.width = videoWidth;
        canvasRef.current.height = videoHeight;
      }

      // make detection
      const hand = await net.estimateHands(video);

      if (hand.length > 0) {
        // Use dynamically loaded fp
        const GE = new fp.GestureEstimator([
          fp.Gestures.VictoryGesture,
          OneFingerGesture,
          ThreeFingerGesture,
        ]);

        const gesture = GE.estimate(hand[0].landmarks, 8);

        if (gesture.gestures !== undefined && gesture.gestures.length > 0) {
          const confidence = gesture.gestures.map(
            (prediction: { score: number }) => prediction.score,
          );
          const maxConfidence = confidence.indexOf(
            Math.max.apply(null, confidence),
          );

          // console.log(`[ ${+Date.now()} ] Gesture detected`)
          setEmoji(gesture.gestures[maxConfidence].name);
        }
      }

      // Draw mesh
      const ctx = canvasRef.current?.getContext('2d');

      drawHand(hand, ctx);
    }
  }

  React.useEffect(() => {
    let interval: NodeJS.Timeout | undefined;

    async function runHandpose() {
      try {
        // ⭐️ DYNAMIC IMPORTS: This tells the bundler to load these large modules
        // in a separate chunk and only when this function is called (on client mount).
        const tf = (window as any).tf;
        // const tfModule = await import('@tensorflow/tfjs');
        const handpose = (window as any).handpose;
        // const handposeModule = await import('@tensorflow-models/handpose');
        // await import('@tensorflow/tfjs-backend-webgl');
        // Explicitly wait for TensorFlow to be ready
        await tf.ready();
        const net = await handpose.load();
        setIsReady(true); // Signal that the model is loaded and ready

        // loop and detect hand
        console.log(`[ ${+Date.now()} ] Successfully load ML modules`);

        interval = setInterval(() => {
          // console.log(`[ ${+Date.now()} ] Detecting hand pose`)
          detect(net, fp); // Pass the dynamically imported fp module to detect
        }, 200);
      } catch (error) {
        console.error('Error loading ML modules:', error);
        // You might want to display a user-friendly error message here
        //
      }

      return function () {
        clearInterval(interval);

        console.log(`[ ${+Date.now()} ] Fingerpose detection ended`);
      };
    }

    runHandpose();
  }, []);

  return (
    <Layout prefersDark={false}>
      <Webcam
        ref={webcamRef}
        style={{
          position: 'absolute',
          marginLeft: 'auto',
          marginRight: 'auto',
          left: 0,
          right: 0,
          textAlign: 'center',
          zIndex: 9,
          width: 640,
          height: 480,
        }}
      />
      {isReady ? undefined : (
        <div className="absolute mx-auto left-0 right-0 z-10 w-[640px] h-[480px] text-center flex flex-col items-center justify-center bg-[#000000BB]">
          <Typography className="text-white">{`Loading...`}</Typography>
        </div>
      )}

      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          marginLeft: 'auto',
          marginRight: 'auto',
          left: 0,
          right: 0,
          textAlign: 'center',
          zIndex: 9,
          width: 640,
          height: 480,
        }}
      />
      {emoji !== null ? (
        <img
          src={new Map(Object.entries(images)).get(emoji)?.src}
          style={{
            position: 'absolute',
            marginLeft: 'auto',
            marginRight: 'auto',
            left: 400,
            bottom: 500,
            right: 0,
            textAlign: 'center',
            height: 100,
            zIndex: 999,
          }}
        />
      ) : (
        ''
      )}
    </Layout>
  );
}
