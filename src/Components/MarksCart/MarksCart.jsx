import React, { use } from 'react';
import { Bar, BarChart, Legend, Tooltip, XAxis, YAxis } from 'recharts';

const MarksCart = ({markPromise}) => {
  const marksDataRes = use(markPromise)
  // console.log(marksData)
  const marksData = marksDataRes.data




  const marksChartData = marksData.map(studentData => { 
    const student = { 
      id: studentData.id,
      name: studentData.name,
      physics: studentData.marks.physics,
      chemistry: studentData.marks.chemistry,
      math: studentData.marks.math,
      average: studentData.marks.average,
      total: studentData.marks.total


    }
    return student;
  })

  console.log(marksChartData)

  
  return (
    <div>
      <BarChart width={1200} height={300} data={marksChartData}>
        <XAxis dataKey={"name"}></XAxis>
        <YAxis></YAxis>
        <Tooltip></Tooltip>
        <Legend></Legend>
        <Bar dataKey={"average"} fill='yellow'></Bar>
        <Bar dataKey={"total"} fill='red'></Bar>
        <Bar dataKey={"physics"} fill='blue'></Bar>
        <Bar dataKey={"chemistry"} fill='green'></Bar>
        <Bar dataKey={"math"} fill='black'></Bar>
        
      </BarChart>
    </div>
  );
};

export default MarksCart;