import React, { useState } from 'react';
import CircleDiagram from './components/CircleDiagram';

// Example datasets for demonstration
const exampleDatasets = {
  'Example 1 (5 items)': [
    'Renewable energies and charging infrastructure',
    'Digital Transformation',
    'Robotics',
    'Bio technology',
    'Future mobility and autonomous driving'
  ],
  'Example 2 (3 items)': [
    'Short Label A',
    'Medium Length Label B',
    'Very Long Label That Tests Text Positioning'
  ],
  'Example 3 (7 items)': [
    'AI & Machine Learning',
    'Cloud Computing',
    'Cybersecurity',
    'IoT Solutions',
    'Blockchain Technology',
    'Data Analytics',
    'Mobile Development'
  ],
  'Example 4 (2 items - minimum)': [
    'First Item',
    'Second Item'
  ],
  'Example 5 (9 items - maximum)': [
    'Item 1',
    'Item 2',
    'Item 3',
    'Item 4',
    'Item 5',
    'Item 6',
    'Item 7',
    'Item 8',
    'Item 9'
  ]
};

const App: React.FC = () => {
  const [selectedExample, setSelectedExample] = useState<string>('Example 1 (5 items)');
  const [customLabels, setCustomLabels] = useState<string>('');
  const [useCustom, setUseCustom] = useState<boolean>(false);

  const getCurrentLabels = (): string[] => {
    if (useCustom && customLabels.trim()) {
      return customLabels.split('\n').map(label => label.trim()).filter(label => label.length > 0);
    }
    return exampleDatasets[selectedExample as keyof typeof exampleDatasets] || [];
  };

  const handleCustomLabelsChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCustomLabels(event.target.value);
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Control Panel */}
      <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        backgroundColor: 'white', 
        borderBottom: '1px solid #ddd', 
        padding: '20px',
        zIndex: 1000,
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: '0 0 20px 0', color: '#333' }}>Circle Diagram Layout - Zapdeck Case Study</h1>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Predefined Examples:
            </label>
            <select 
              value={selectedExample}
              onChange={(e) => {
                setSelectedExample(e.target.value);
                setUseCustom(false);
              }}
              style={{ padding: '8px', fontSize: '14px', minWidth: '200px' }}
            >
              {Object.keys(exampleDatasets).map(key => (
                <option key={key} value={key}>{key}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Custom Labels (one per line):
            </label>
            <textarea
              value={customLabels}
              onChange={handleCustomLabelsChange}
              onFocus={() => setUseCustom(true)}
              placeholder="Enter custom labels, one per line..."
              style={{ 
                padding: '8px', 
                fontSize: '14px', 
                width: '300px', 
                height: '80px',
                resize: 'vertical'
              }}
            />
          </div>

          <div style={{ marginTop: '25px' }}>
            <button
              onClick={() => setUseCustom(!useCustom)}
              style={{
                padding: '8px 16px',
                fontSize: '14px',
                backgroundColor: useCustom ? '#007bff' : '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              {useCustom ? 'Using Custom' : 'Use Custom'}
            </button>
          </div>
        </div>

        <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
          Current: {getCurrentLabels().length} items | 
          Requirements: 2-9 items, evenly distributed, numbered clockwise
        </div>
      </div>

      {/* Diagram Container */}
      <div style={{ marginTop: '160px' }}>
        <CircleDiagram 
          labels={getCurrentLabels()}
          canvasWidth={1920}
          canvasHeight={1080}
        />
      </div>
    </div>
  );
};

export default App;