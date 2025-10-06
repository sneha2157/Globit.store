
import React from 'react';
import { useForm } from 'react-hook-form';

const BannerForm = ({ component, onSave }) => {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      heading: component?.heading || '',
      subheading: component?.subheading || '',
      images: component?.images?.[0] || '',
      link: component?.link || '',
    },
  });

  const onSubmit = (data) => {
    onSave({
      ...component,
      type: 'banner',
      ...data,
      images: [data.images] // API expects an array of images
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 border rounded-md mb-4">
      <h3 className="font-bold mb-2">Banner Section</h3>
      <div className="mb-2">
        <label>Heading</label>
        <input {...register('heading')} className="w-full p-2 border rounded" />
      </div>
      <div className="mb-2">
        <label>Subheading</label>
        <input {...register('subheading')} className="w-full p-2 border rounded" />
      </div>
      <div className="mb-2">
        <label>Image URL</label>
        <input {...register('images')} className="w-full p-2 border rounded" />
      </div>
      <div className="mb-2">
        <label>Link</label>
        <input {...register('link')} className="w-full p-2 border rounded" />
      </div>
      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded mt-4">Save Component</button>
    </form>
  );
};

export default BannerForm;
