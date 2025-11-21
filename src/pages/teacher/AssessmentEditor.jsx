// src/pages/teacher/AssessmentEditor.jsx
import React, { useState } from 'react';
import AppLayout from '../../layout/AppLayout';
import AssessmentForm from '../../components/forms/AssessmentForm';

export default function AssessmentEditor() {
  const [saved, setSaved] = useState(false);

  async function handleSave(data) {
    // استخدم services/assessmentsService.createAssessment
    // مثال: await createAssessment(data)
    setSaved(true);
    alert('تم حفظ التقييم');
  }

  return (
    <AppLayout role="teacher">
      <h2 className="text-xl font-semibold mb-4">محرر التقييم</h2>
      <AssessmentForm onSave={handleSave} />
      {saved && <div className="mt-4 text-green-600">تم الحفظ بنجاح</div>}
    </AppLayout>
  );
}
