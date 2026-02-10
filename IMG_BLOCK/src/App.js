import React, { useState } from 'react';
import './App.js';

function App() {
  // Create dummy image data (using placeholder images)
  const [images] = useState([
    { id: 1, url: 'https://picsum.photos/200/200?random=1', title: 'Image 1' },
    { id: 2, url: 'https://picsum.photos/200/200?random=2', title: 'Image 2' },
    { id: 3, url: 'https://picsum.photos/200/200?random=3', title: 'Image 3' },
    { id: 4, url: 'https://picsum.photos/200/200?random=4', title: 'Image 4' },
    { id: 5, url: 'https://picsum.photos/200/200?random=5', title: 'Image 5' },
    { id: 6, url: 'https://picsum.photos/200/200?random=6', title: 'Image 6' },
    { id: 7, url: 'https://picsum.photos/200/200?random=7', title: 'Image 7' },
    { id: 8, url: 'https://picsum.photos/200/200?random=8', title: 'Image 8' },
    { id: 9, url: 'https://picsum.photos/200/200?random=9', title: 'Image 9' },
  ]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Image Block Table</h1>
      
      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>Image ID</th>
            <th>Image Block</th>
            <th>Title</th>
          </tr>
        </thead>
        <tbody>
          {images.map((image) => (
            <tr key={image.id}>
              <td>{image.id}</td>
              <td>
                <img 
                  src={image.url} 
                  alt={image.title}
                  width="150"
                  height="150"
                />
              </td>
              <td>{image.title}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: '40px' }}>Image Grid Block Layout</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginTop: '20px' }}>
        {images.map((image) => (
          <div key={image.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
            <img 
              src={image.url} 
              alt={image.title}
              width="100%"
              height="auto"
            />
            <p>{image.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
