import React from 'react';
import { CartesianGrid, Legend, Line, LineChart, XAxis, YAxis } from 'recharts';

const resultData = [
  {
    "id": 1,
    "name": "Aarif",
    "physics": 85,
    "chemistry": 78,
    "biology": 82,
    "math": 91,
    "total": 336,
    "average": 84
  },
  {
    "id": 2,
    "name": "Mitu",
    "physics": 92,
    "chemistry": 88,
    "biology": 79,
    "math": 95,
    "total": 354,
    "average": 88.5
  },
  {
    "id": 3,
    "name": "Sohan",
    "physics": 76,
    "chemistry": 72,
    "biology": 81,
    "math": 69,
    "total": 298,
    "average": 74.5
  },
  {
    "id": 4,
    "name": "Jannat",
    "physics": 88,
    "chemistry": 91,
    "biology": 84,
    "math": 87,
    "total": 350,
    "average": 87.5
  },
  {
    "id": 5,
    "name": "Rafi",
    "physics": 69,
    "chemistry": 65,
    "biology": 71,
    "math": 74,
    "total": 279,
    "average": 69.75
  },
  {
    "id": 6,
    "name": "Nabila",
    "physics": 95,
    "chemistry": 94,
    "biology": 89,
    "math": 97,
    "total": 375,
    "average": 93.75
  },
  {
    "id": 7,
    "name": "Rashed",
    "physics": 81,
    "chemistry": 77,
    "biology": 73,
    "math": 85,
    "total": 316,
    "average": 79
  },
  {
    "id": 8,
    "name": "Farhana",
    "physics": 73,
    "chemistry": 79,
    "biology": 76,
    "math": 80,
    "total": 308,
    "average": 77
  },
  {
    "id": 9,
    "name": "Imran",
    "physics": 64,
    "chemistry": 68,
    "biology": 70,
    "math": 72,
    "total": 274,
    "average": 68.5
  },
  {
    "id": 10,
    "name": "Anika",
    "physics": 90,
    "chemistry": 85,
    "biology": 92,
    "math": 94,
    "total": 361,
    "average": 90.25
  }
]








const ResultCart = () => {
  return (
    <div className='w-full flex justify-center mt-8'>
      <LineChart width={800} height={300} data={resultData}>
        <CartesianGrid />
        <XAxis dataKey="name"/>
        <YAxis></YAxis>
        <Line dataKey="math"/>
        <Line dataKey={"chemistry"} stroke='red'/>
        <Legend></Legend>
      </LineChart>
    </div>
  );
};

export default ResultCart;