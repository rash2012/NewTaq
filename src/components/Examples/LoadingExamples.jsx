// src/components/Examples/LoadingExamples.jsx
import React from 'react';
import LoadingSpinner from '../Common/LoadingSpinner';

const LoadingExamples = () => {
  return (
    <div className="p-6 space-y-8">
      {/* أمثلة أساسية */}
      <div>
        <h3 className="text-lg font-semibold mb-4">أحجام مختلفة:</h3>
        <div className="flex items-center gap-4">
          <LoadingSpinner size="small" />
          <LoadingSpinner size="medium" />
          <LoadingSpinner size="large" />
          <LoadingSpinner size="xlarge" />
        </div>
      </div>

      {/* ألوان مختلفة */}
      <div>
        <h3 className="text-lg font-semibold mb-4">ألوان مختلفة:</h3>
        <div className="flex items-center gap-4">
          <LoadingSpinner color="primary" />
          <LoadingSpinner color="success" />
          <LoadingSpinner color="warning" />
          <LoadingSpinner color="danger" />
        </div>
      </div>

      {/* أنواع مختلفة */}
      <div>
        <h3 className="text-lg font-semibold mb-4">أنماط مختلفة:</h3>
        <div className="flex items-center gap-4">
          <LoadingSpinner type="spinner" text="Spinner" />
          <LoadingSpinner type="dots" text="Dots" />
          <LoadingSpinner type="pulse" text="Pulse" />
          <LoadingSpinner type="bar" text="Bar" />
        </div>
      </div>

      {/* استخدامات متقدمة */}
      <div>
        <h3 className="text-lg font-semibold mb-4">استخدامات متقدمة:</h3>
        
        {/* مع نص */}
        <div className="mb-4">
          <LoadingSpinner 
            size="medium" 
            text="جاري تحميل البيانات..." 
          />
        </div>
        
        {/* overlay */}
        <div className="relative h-32 border rounded-lg p-4">
          <p>محتوى الصفحة...</p>
          {/* محاكاة overlay */}
          <div className="absolute inset-0 bg-gray-100 bg-opacity-50 flex items-center justify-center">
            <LoadingSpinner 
              overlay 
              text="جاري الحفظ..." 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingExamples;