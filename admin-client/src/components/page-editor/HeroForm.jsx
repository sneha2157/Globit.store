
import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';

const HeroForm = ({ component, onSave }) => {
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      heading: component?.heading || '',
      subheading: component?.subheading || '',
      images: component?.images?.map(url => ({ url })) || [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'images',
  });

  const onSubmit = (data) => {
    onSave({
      ...component,
      type: 'hero',
      ...data,
      images: data.images.map(img => img.url),
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 border rounded-md mb-4">
      <h3 className="font-bold mb-2">Hero Section</h3>
      <div className="mb-2">
        <label>Heading</label>
        <input {...register('heading')} className="w-full p-2 border rounded" />
      </div>
      <div className="mb-2">
        <label>Subheading</label>
        <input {...register('subheading')} className="w-full p-2 border rounded" />
      </div>
      <div>
        <label>Images</label>
        {fields.map((field, index) => (
          <div key={field.id} className="flex items-center mb-2">
            <input {...register(`images.${index}.url`)} className="w-full p-2 border rounded" placeholder="Image URL" />
            <button type="button" onClick={() => remove(index)} className="bg-red-500 text-white px-2 py-1 rounded ml-2">Remove</button>
          </div>
        ))}
        <button type="button" onClick={() => append({ url: '' })} className="bg-blue-500 text-white px-2 py-1 rounded">Add Image</button>
      </div>
      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded mt-4">Save Component</button>
    </form>
  );
};

export default HeroForm;
