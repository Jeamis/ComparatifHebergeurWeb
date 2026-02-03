import React from 'react';

interface Props {
  title: string;
  content: React.ReactNode;
}

export const GenericTextPage: React.FC<Props> = ({ title, content }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8 pb-4 border-b border-gray-200">{title}</h1>
      <div className="prose prose-blue max-w-none text-gray-700">
        {content}
      </div>
    </div>
  );
};
