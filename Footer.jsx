import React, { useState } from 'react';

export default function PaginationExample() {
  const items = Array.from({ length: 42 }, (_, i) => `Item ${i + 1}`);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '400px', margin: '20px auto' }}>
      <ul>
        {currentItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div style={{ display: 'flex', gap: '6px', marginTop: '12px' }}>
        <button 
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} 
          disabled={currentPage === 1}
        >
          Vorige
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            style={{ fontWeight: currentPage === page ? 'bold' : 'normal' }}
          >
            {page}
          </button>
        ))}

        <button 
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))} 
          disabled={currentPage === totalPages}
        >
          Volgende
        </button>
      </div>
    </div>
  );
}

