import React, { useMemo, useState } from 'react';

export default function App() {
  const sampleData = [
    {
      sku: '100245',
      description: 'Chicken Breast Fillet',
      location: 'A-12-04',
      packSize: '12',
      soh: '220',
      lpnQty: '48',
      replenRate: '0.62',
      supplier: 'Coles DC',
      category: 'Frozen',
    },
    {
      sku: '100781',
      description: 'Frozen Fries 2kg',
      location: 'B-08-01',
      packSize: '6',
      soh: '110',
      lpnQty: '30',
      replenRate: '0.48',
      supplier: 'McCain',
      category: 'Frozen',
    },
    {
      sku: '100912',
      description: 'Soft Drink Cola',
      location: 'C-14-09',
      packSize: '24',
      soh: '560',
      lpnQty: '96',
      replenRate: '0.77',
      supplier: 'Coca Cola',
      category: 'Beverages',
    },
    {
      sku: '101204',
      description: 'Chocolate Ice Cream',
      location: 'D-03-07',
      packSize: '8',
      soh: '95',
      lpnQty: '40',
      replenRate: '0.41',
      supplier: 'Bulla',
      category: 'Desserts',
    },
  ];

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('sku');
  const [selectedItem, setSelectedItem] = useState(null);

  const filtered = useMemo(() => {
    const term = search.toLowerCase();

    return sampleData
      .filter((item) => {
        const matchesSearch =
          item.sku.toLowerCase().includes(term) ||
          item.description.toLowerCase().includes(term) ||
          item.location.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term) ||
          item.supplier.toLowerCase().includes(term);

        const matchesCategory =
          selectedCategory === 'All' || item.category === selectedCategory;

        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'soh') {
          return Number(b.soh) - Number(a.soh);
        }

        if (sortBy === 'replen') {
          return Number(a.replenRate) - Number(b.replenRate);
        }

        return a.sku.localeCompare(b.sku);
      });
  }, [search, selectedCategory, sortBy]);

  const lowStock = sampleData.filter((item) => Number(item.soh) < 120).length;
  const replenNeeded = sampleData.filter((item) => Number(item.replenRate) < 0.5).length;
  const locations = new Set(sampleData.map((item) => item.location)).size;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #111827 50%, #1e293b 100%)',
        padding: '40px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div
          style={{
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(12px)',
            borderRadius: '28px',
            padding: '40px',
            marginBottom: '30px',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '20px',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-block',
                  background: '#111827',
                  color: 'white',
                  padding: '10px 18px',
                  borderRadius: '999px',
                  marginBottom: '20px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                }}
              >
                Warehouse Dashboard
              </div>

              <h1
                style={{
                  fontSize: '52px',
                  color: 'white',
                  marginBottom: '12px',
                  marginTop: 0,
                }}
              >
                Inventory Lookup
              </h1>

              <p style={{ color: '#cbd5e1', fontSize: '18px', margin: 0 }}>
                Search inventory and click rows for more details.
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
                width: '100%',
                maxWidth: '900px',
              }}
            >
              <input
                type="text"
                placeholder="Search SKU, location, supplier..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  flex: 1,
                  padding: '18px 22px',
                  borderRadius: '18px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.1)',
                  color: 'white',
                  fontSize: '16px',
                  outline: 'none',
                }}
              />

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={selectStyle}
              >
                <option value="All">All Categories</option>
                <option value="Frozen">Frozen</option>
                <option value="Beverages">Beverages</option>
                <option value="Desserts">Desserts</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={selectStyle}
              >
                <option value="sku">Sort by SKU</option>
                <option value="soh">Highest SOH</option>
                <option value="replen">Lowest Replen</option>
              </select>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            marginBottom: '30px',
          }}
        >
          <DashboardCard title="Total SKUs" value={sampleData.length} />
          <DashboardCard title="Locations" value={locations} />
          <DashboardCard title="Low Stock" value={lowStock} />
          <DashboardCard title="Replen Needed" value={replenNeeded} />
        </div>

        <div
          style={{
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(12px)',
            borderRadius: '28px',
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div
            style={{
              padding: '24px 30px',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            <h2 style={{ color: 'white', margin: 0 }}>Inventory Table</h2>

            <div
              style={{
                background: '#111827',
                color: 'white',
                padding: '10px 18px',
                borderRadius: '999px',
                fontWeight: 'bold',
              }}
            >
              {filtered.length} Results
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                  {['SKU', 'Description', 'Location', 'SOH', 'Category', 'Supplier', 'Replen'].map((heading) => (
                    <th
                      key={heading}
                      style={{
                        padding: '20px',
                        color: '#f8fafc',
                        textAlign: 'left',
                      }}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filtered.map((item) => (
                  <tr
                    key={item.sku}
                    onClick={() => setSelectedItem(item)}
                    style={{
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                      cursor: 'pointer',
                    }}
                  >
                    <td style={cellStyle}>{item.sku}</td>
                    <td style={cellStyle}>{item.description}</td>
                    <td style={cellStyle}>{item.location}</td>
                    <td style={cellStyle}>{item.soh}</td>
                    <td style={cellStyle}>{item.category}</td>
                    <td style={cellStyle}>{item.supplier}</td>
                    <td style={cellStyle}>{item.replenRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {selectedItem && (
          <div
            style={{
              marginTop: '30px',
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(12px)',
              borderRadius: '28px',
              padding: '30px',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px',
              }}
            >
              <h2 style={{ color: 'white', margin: 0 }}>SKU Details</h2>

              <button
                onClick={() => setSelectedItem(null)}
                style={{
                  background: '#7f1d1d',
                  color: 'white',
                  border: 'none',
                  padding: '10px 16px',
                  borderRadius: '12px',
                  cursor: 'pointer',
                }}
              >
                Close
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '20px',
              }}
            >
              <DetailCard label="SKU" value={selectedItem.sku} />
              <DetailCard label="Description" value={selectedItem.description} />
              <DetailCard label="Location" value={selectedItem.location} />
              <DetailCard label="SOH" value={selectedItem.soh} />
              <DetailCard label="Supplier" value={selectedItem.supplier} />
              <DetailCard label="Category" value={selectedItem.category} />
              <DetailCard label="Pack Size" value={selectedItem.packSize} />
              <DetailCard label="LPN Qty" value={selectedItem.lpnQty} />
              <DetailCard label="Replen Rate" value={selectedItem.replenRate} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DashboardCard({ title, value }) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.08)',
        borderRadius: '24px',
        padding: '28px',
        border: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <p style={{ color: '#cbd5e1', marginBottom: '14px' }}>{title}</p>
      <h2 style={{ color: 'white', fontSize: '42px', margin: 0 }}>{value}</h2>
    </div>
  );
}

function DetailCard({ label, value }) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.05)',
        padding: '20px',
        borderRadius: '18px',
      }}
    >
      <p style={{ color: '#94a3b8', marginTop: 0 }}>{label}</p>
      <h3 style={{ color: 'white', marginBottom: 0 }}>{value}</h3>
    </div>
  );
}

const selectStyle = {
  padding: '18px',
  borderRadius: '18px',
  border: '1px solid rgba(255,255,255,0.2)',
  background: 'rgba(255,255,255,0.1)',
  color: 'white',
  fontSize: '16px',
};

const cellStyle = {
  padding: '20px',
  color: '#e2e8f0',
};
