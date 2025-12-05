import React from "react";

export default function Education() {
  const educationData = [
    {
      degree: "Diploma in Computer Science",
      institution: "Pure IT & Technical Training Institute",
      location: "Sreepur, Gazipur, Bangladesh",
      duration: "Jan 2015 – Dec 2018",
      serialNo: "60586225374805219",
      rollNo: "452576",
      regNo: "74805219",
      graduationDate: "Sunday, December 02, 2018",
    },
  ];

  return (
    <section id="education" className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
        🎓 Education
      </h2>

      <div className="flex flex-col gap-6">
        {educationData.map((edu, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">
              {edu.degree}
            </h3>
            <p className="text-gray-700 mb-1">{edu.institution}</p>
            <p className="text-gray-500 mb-1">{edu.location}</p>
            <p className="text-gray-500 mb-1">Duration: {edu.duration}</p>
            <p className="text-gray-500 mb-1">Roll No.: {edu.rollNo}</p>
            <p className="text-gray-500 mb-1">Registration No.: {edu.regNo}</p>
            <p className="text-gray-500">
              Graduation Date: {edu.graduationDate}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
