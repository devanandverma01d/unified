import React, { useState } from 'react';

// Define your organizational structure here - EASY TO MODIFY
const orgData = {
  board: 'Board of Directors',
  ceo: 'CEO',
  departments: [
    {
      name: 'Sales &\nMarketing',
      subDepts: ['Field Sales\nForce', 'E-commerce &\nDirect Sales', 'Customer\nService']
    },
    {
      name: 'Production',
      subDepts: ['Component\nManufacture', 'Product\nAssembly', 'Quality\nControl']
    },
    {
      name: 'Human\nResources',
      subDepts: []
    },
    {
      name: 'Finance',
      subDepts: ['Management\nAccounting', 'Financial\nAccounting']
    },
    {
      name: 'Research &\nDevelopment',
      subDepts: []
    },
    {
      name: 'Purchasing',
      subDepts: []
    }
  ]
};

const OrganizationalStructure: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-slate-950' : 'bg-white'} py-12 px-6`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`text-4xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Organizational Structure
          </h1>
        </div>

        {/* SVG Organizational Chart */}
        <div className="flex justify-center">
          <svg width="1100" height="700" className={isDarkMode ? 'text-white' : 'text-black'}>
            {/* Board of Directors */}
            <rect x="400" y="20" width="300" height="60" fill="none" stroke="currentColor" strokeWidth="2" />
            <text x="550" y="55" textAnchor="middle" className="font-bold text-lg" fill="currentColor">
              {orgData.board}
            </text>

            {/* Line from Board to CEO */}
            <line x1="550" y1="80" x2="550" y2="120" stroke="currentColor" strokeWidth="2" />

            {/* CEO */}
            <rect x="425" y="120" width="250" height="60" fill="none" stroke="currentColor" strokeWidth="2" />
            <text x="550" y="155" textAnchor="middle" className="font-bold text-lg" fill="currentColor">
              {orgData.ceo}
            </text>

            {/* Line from CEO down */}
            <line x1="550" y1="180" x2="550" y2="220" stroke="currentColor" strokeWidth="2" />

            {/* Horizontal line connecting all departments */}
            <line x1="80" y1="220" x2="1020" y2="220" stroke="currentColor" strokeWidth="2" />

            {/* Departments - 6 boxes */}
            {orgData.departments.map((dept, index) => {
              const x = 20 + (index * 170);
              const hasSubDepts = dept.subDepts.length > 0;

              return (
                <g key={index}>
                  {/* Line from horizontal line to department */}
                  <line x1={x + 85} y1="220" x2={x + 85} y2="260" stroke="currentColor" strokeWidth="2" />

                  {/* Department box */}
                  <rect x={x} y="260" width="150" height="70" fill="none" stroke="currentColor" strokeWidth="2" />
                  <text x={x + 75} y="285" textAnchor="middle" className="font-semibold text-sm" fill="currentColor">
                    {dept.name.split('\n').map((line, i) => (
                      <tspan x={x + 75} dy={i === 0 ? 0 : 18} key={i}>{line}</tspan>
                    ))}
                  </text>

                  {/* Sub-departments if any */}
                  {hasSubDepts && (
                    <>
                      {/* Line from department down */}
                      <line x1={x + 85} y1="330" x2={x + 85} y2="370" stroke="currentColor" strokeWidth="2" />

                      {/* Horizontal line for sub-departments */}
                      {dept.subDepts.length > 1 && (
                        <line 
                          x1={x + 85 - ((dept.subDepts.length - 1) * 85)} 
                          y1="370" 
                          x2={x + 85 + ((dept.subDepts.length - 1) * 85)} 
                          y2="370" 
                          stroke="currentColor" 
                          strokeWidth="2" 
                        />
                      )}

                      {/* Sub-department boxes */}
                      {dept.subDepts.map((subDept, subIndex) => {
                        const subX = x + 85 - ((dept.subDepts.length - 1) * 85) + (subIndex * 170) - 75;
                        
                        return (
                          <g key={subIndex}>
                            {/* Line from horizontal to sub-dept */}
                            <line x1={subX + 75} y1="370" x2={subX + 75} y2="410" stroke="currentColor" strokeWidth="2" />
                            
                            {/* Sub-department box */}
                            <rect x={subX} y="410" width="150" height="70" fill="none" stroke="currentColor" strokeWidth="2" />
                            <text x={subX + 75} y="435" textAnchor="middle" className="text-sm" fill="currentColor">
                              {subDept.split('\n').map((line, i) => (
                                <tspan x={subX + 75} dy={i === 0 ? 0 : 18} key={i}>{line}</tspan>
                              ))}
                            </text>

                            {/* Arrow pointing to sub-dept */}
                            <path 
                              d={`M ${subX + 10} ${445} L ${subX} ${445} L ${subX + 5} ${440} M ${subX} ${445} L ${subX + 5} ${450}`} 
                              stroke="currentColor" 
                              strokeWidth="2" 
                              fill="none"
                            />
                          </g>
                        );
                      })}
                    </>
                  )}

                  {/* Arrow pointing to department */}
                  <path 
                    d={`M ${x + 10} ${295} L ${x} ${295} L ${x + 5} ${290} M ${x} ${295} L ${x + 5} ${300}`} 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    fill="none"
                  />
                </g>
              );
            })}

            {/* Arrows between departments (Sales to Production to Finance) */}
            {/* Sales to Field Sales */}
            <path d="M 180 330 L 180 370 L 95 370 L 95 410" stroke="currentColor" strokeWidth="2" fill="none" />
            
            {/* Field Sales to Component Manufacture */}
            <path d="M 170 480 L 210 480 L 210 520 L 265 520 L 265 410" stroke="currentColor" strokeWidth="2" fill="none" />

            {/* Component Manufacture to Management Accounting */}
            <path d="M 340 480 L 380 480 L 380 520 L 605 520 L 605 410" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </div>

        {/* Instructions for modification */}
        <div className={`mt-12 p-6 rounded-xl ${isDarkMode ? 'bg-slate-800 text-white' : 'bg-gray-100 text-gray-900'} border-2 border-dashed ${isDarkMode ? 'border-slate-600' : 'border-gray-300'}`}>
          <h3 className="text-xl font-bold mb-4">How to Modify This Structure:</h3>
          <div className="space-y-2 text-sm">
            <p>1. <strong>Edit Department Names:</strong> Modify the 'name' field in orgData.departments array</p>
            <p>2. <strong>Add/Remove Departments:</strong> Add or remove objects from orgData.departments array</p>
            <p>3. <strong>Add/Remove Sub-departments:</strong> Edit the 'subDepts' array for each department</p>
            <p>4. <strong>Change Board/CEO:</strong> Edit orgData.board and orgData.ceo</p>
            <p>5. <strong>Adjust Spacing:</strong> Modify the x, y coordinates and width values in the SVG elements</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationalStructure;

// ============================================
// HOW TO MODIFY
// ============================================

/*
TO ADD A NEW DEPARTMENT:
Add to the departments array:
{
  name: 'IT Department',
  subDepts: ['Software Dev', 'Network Admin']
}

TO REMOVE A DEPARTMENT:
Simply delete it from the departments array

TO CHANGE LAYOUT:
- Adjust the 'x' value calculation: x = 20 + (index * 170)
- Change 170 to increase/decrease spacing between departments
- Adjust SVG width/height if needed

TO ADD MORE SUB-DEPARTMENTS:
Just add more strings to the subDepts array:
subDepts: ['Sub 1', 'Sub 2', 'Sub 3', 'Sub 4']
*/