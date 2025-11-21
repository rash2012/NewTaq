// src/components/forms/AssessmentForm.jsx
import React, { useState } from 'react';
import Button from '../ui/Button';

export default function AssessmentForm({ initial = {}, onSave }) {
  const [title, setTitle] = useState(initial.title_ar || '');
  const [date, setDate] = useState(initial.assessment_date || '');

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave({ title_ar: title, assessment_date: date }); }}>
      <div className="bg-white p-4 rounded shadow space-y-3">
        <div>
          <label className="block text-sm">عنوان التقييم</label>
          <input className="mt-1 w-full border rounded px-3 py-2" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm">التاريخ</label>
          <input type="date" className="mt-1 border rounded px-3 py-2" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div>
          <Button type="submit">حفظ</Button>
        </div>
      </div>
    </form>
  );
}
