import React from 'react';
import { UploadCloud, User } from 'lucide-react';
const UploadSheet = ({ setPage, user, onUploadSheet }) => ( // MODIFIED: Added user and onUploadSheet
    <div className="flex-1 p-10">
      <h1 className="text-4xl font-bold mb-2">Upload Sheet</h1>
      <p className="text-gray-400 mb-8">
        Fill in the details below to upload your study material to the marketplace.
      </p>
  
      <div className="bg-gray-800 rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
        {/* MODIFIED: Added onSubmit handler */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const newSheetData = {
              title: formData.get('fileName'),
              description: formData.get('description'),
              subject: formData.get('subject'),
              year: formData.get('year'),
              price: formData.get('price'),
            };
            
            // Validate required fields
            if (!newSheetData.title || !newSheetData.price || newSheetData.price <= 0) {
              // In a real app, show a better error message
              alert("Please fill in at least a valid File Name and Price.");
              return;
            }
  
            onUploadSheet(newSheetData);
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column: File Details */}
            <div className="space-y-6">
              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Study Sheet File</label>
                <div className="mt-1 flex justify-center px-6 pt-10 pb-10 border-2 border-gray-600 border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                    <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-400">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer bg-gray-800 rounded-md font-medium text-purple-400 hover:text-purple-300"
                      >
                        <span>Upload a file</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PDF, DOCX, PPTX up to 10MB</p>
                  </div>
                </div>
              </div>
  
              {/* File Name */}
              <div>
                <label htmlFor="fileName" className="block text-sm font-medium text-gray-300 mb-2">
                  File Name
                </label>
                <input
                  type="text"
                  id="fileName"
                  name="fileName" // MODIFIED: Added name attribute
                  placeholder="e.g., Quantum Physics Midterm Review"
                  className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
  
              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description" // MODIFIED: Added name attribute
                  rows="4"
                  placeholder="A comprehensive guide covering all topics for the upcoming midterm..."
                  className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                ></textarea>
              </div>
            </div>
  
            {/* Right Column: Metadata */}
            <div className="space-y-6">
              {/* Cover Image */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Cover Image</label>
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center">
                    <User className="w-10 h-10 text-gray-500" />
                  </div>
                  <button
                    type="button"
                    className="bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg"
                  >
                    Change
                  </button>
                </div>
              </div>
  
              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject" // MODIFIED: Added name attribute
                  className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
                >
                  <option>Select Subject</option>
                  <option>Mathematics</option>
                  <option>Physics</option>
                  <option>Computer Science</option>
                  <option>Statistics</option>
                  <option>Other</option>
                </select>
              </div>
  
              {/* Year */}
              <div>
                <label htmlFor="year" className="block text-sm font-medium text-gray-300 mb-2">
                  Year
                </label>
                <select
                  id="year"
                  name="year" // MODIFIED: Added name attribute
                  className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
                >
                  <option>Select Year</option>
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                </select>
              </div>
  
              {/* Price */}
              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-300 mb-2">
                  Price ($)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    id="price"
                    name="price" // MODIFIED: Added name attribute
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                  <span className="absolute inset-y-0 right-4 flex items-center text-gray-400">
                    USD
                  </span>
                </div>
              </div>
            </div>
          </div>
  
          {/* Form Actions */}
          <div className="flex justify-end space-x-4 mt-10 border-t border-gray-700 pt-6">
            <button
              type="button"
              onClick={() => setPage('seller-dashboard')}
              className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              Upload & Publish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
  export default UploadSheet;