import React, { useEffect, useState } from 'react';
import Card from '../../../components/card.jsx';

const GalleryCard = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await fetch(`https://picsum.photos/v2/list?page=${index}&limit=15`);
    const data = await response.json();
    setUserData(data);
  };

  useEffect(() => {
    getData();
  }, [index]);

  let printUserData = (
    <h3 className="text-gray-400 text-3xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      loading...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => (
      <div key={idx}>
        <Card elem={elem} />
      </div>
    ));
  }

  return (
    <div className="flex h-[90%] flex-wrap gap-4 p-2 sm:overflow-auto">
      {printUserData}
    </div>
  );
};

export default GalleryCard;