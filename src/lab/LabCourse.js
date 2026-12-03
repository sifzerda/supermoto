// src/lab/LabCourse.js
const LabCourse = {
  id: "lab",
  name: "Bike Testing Lab",
  environment: "arena",

  start: [-20, 0.9, 0],
  finish: [25, 0, 0],

  bounds: {
    minX: -25,
    maxX: 30,
  },

  obstacles: [
    {
      id: "small-step",
      type: "box",
      position: [-7, 0.075, 0],
      size: [1.5, 0.15, 2.5],
      color: "#777777",
    },
    {
      id: "medium-step",
      type: "box",
      position: [-2, 0.15, 0],
      size: [1.5, 0.3, 2.5],
      color: "#777777",
    },
    {
      id: "ramp",
      type: "box",
      position: [4, 0.5, 0],
      rotation: [0, 0, 0.25],
      size: [4, 0.2, 2.5],
      color: "#876342",
    },
    {
      id: "ramp-platform",
      type: "box",
      position: [7.25, 0.5, 0],
      size: [2.6, 1, 2.5],
      color: "#68605a",
    },
    {
      id: "large-step",
      type: "box",
      position: [12, 0.375, 0],
      size: [2, 0.75, 2.5],
      color: "#777777",
    },
    {
      id: "tractor-tyre",
      type: "tyre",
      position: [17, 0.7, 0],
      radius: 0.7,
      width: 1.2,
    },
  ],
};

export default LabCourse;