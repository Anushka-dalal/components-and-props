import React from "react";

function Course({ courseName, modules}) {
  return (
    <>
      <h2>9. Course Component with Array Props</h2>
      <p>Course Name = {courseName}</p>
      <p>Modules = {modules.map((mod) => mod != modules[modules.length - 1] ? mod + ", " : mod + ".")}</p>
    </>
  );
}

export default Course;
