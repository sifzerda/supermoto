// src/courses/course01.js
const course01 = {
  id: 1,
  name: "Training Arena",
  environment: "arena",

  start: [-15, 1.3, 0],
  finish: [18, 0, 0],

  bounds: {
    minX: -20,
    maxX: 22,
  },

  medalTimes: {
    gold: 30,
    silver: 45,
    bronze: 60,
  },

  obstacles: [
    {
      id: "ramp-01",
      type: "box",
      position: [-9, 0.45, 0],
      rotation: [0, 0, 0.3],
      size: [3.5, 0.3, 2.5],
      color: "#876342",
    },
    {
      id: "platform-01",
      type: "box",
      position: [-5.8, 0.65, 0],
      size: [3, 1.3, 2.5],
      color: "#70645a",
    },
    {
      id: "barrel-01",
      type: "cylinder",
      position: [-1, 0.65, 0],
      radius: 0.55,
      height: 1.3,
      color: "#736040",
    },
    {
      id: "tyre-01",
      type: "tyre",
      position: [3, 0.95, 0],
      radius: 0.95,
      width: 1.2,
    },
    {
      id: "ramp-02",
      type: "box",
      position: [8, 0.8, 0],
      rotation: [0, 0, 0.4],
      size: [4, 0.35, 2.5],
      color: "#876342",
    },
    {
      id: "platform-02",
      type: "box",
      position: [12, 1.1, 0],
      size: [3, 2.2, 2.5],
      color: "#68605a",
    },
  ],
};

export default course01;