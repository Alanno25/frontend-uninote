import React, { useState } from 'react';
import { UploadCloud, User, X, FileText } from 'lucide-react';

const UploadSheet = ({ setPage, user, onUploadSheet }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [coverImage, setCoverImage] = useState(null);

  // ฟังก์ชันตรวจสอบไฟล์
  const validateFile = (file) => {
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'application/msword',
      'application/vnd.ms-powerpoint'
    ];

    if (!allowedTypes.includes(file.type)) {
      setFileError('Please upload PDF, DOCX, or PPTX files only');
      return false;
    }

    if (file.size > maxSize) {
      setFileError(`File too large. Maximum size is 10MB (current: ${(file.size / 1024 / 1024).toFixed(2)}MB)`);
      return false;
    }

    setFileError('');
    return true;
  };

  // จัดการการเลือกไฟล์
  const handleFileSelect = (file) => {
    if (file && validateFile(file)) {
      setSelectedFile(file);
    }
  };

  // จัดการ Drag & Drop
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  // ลบไฟล์
  const handleRemoveFile = () => {
    setSelectedFile(null);
    setFileError('');
  };

  // จัดการอัพโหลดรูปภาพปก
  const handleCoverImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const maxSize = 2 * 1024 * 1024; // 2MB
      const allowedTypes = ['image/jpeg', 'image/png'];

      if (!allowedTypes.includes(file.type)) {
        alert('Please upload JPG or PNG images only');
        return;
      }

      if (file.size > maxSize) {
        alert(`Image too large. Maximum size is 2MB (current: ${(file.size / 1024 / 1024).toFixed(2)}MB)`);
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // ส่งฟอร์ม
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedFile) {
      alert("Please upload a file first.");
      return;
    }

    const formData = new FormData(e.target);
    const newSheetData = {
      title: formData.get('fileName'),
      description: formData.get('description'),
      subject: selectedSubject === 'Other' ? formData.get('customSubject') : formData.get('subject'),
      course: selectedSubject === 'Other' ? formData.get('customSubject') : formData.get('subject'),
      year: formData.get('year'),
      price: parseFloat(formData.get('price')),
      image: coverImage || 'https://via.placeholder.com/400x300?text=No+Cover+Image',
      author: user?.name || 'Anonymous'
    };

    // Validate required fields
    if (!newSheetData.title || !newSheetData.price || newSheetData.price <= 0) {
      alert("Please fill in at least a valid File Name and Price.");
      return;
    }

    onUploadSheet(newSheetData);
  };

  return (
    <div className="flex-1 p-10">
      <h1 className="text-4xl font-bold mb-2">Upload Sheet</h1>
      <p className="text-gray-400 mb-8">
        Fill in the details below to upload your study material to the marketplace.
      </p>

      <div className="bg-gray-800 rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column: File Details */}
            <div className="space-y-6">
              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Study Sheet File <span className="text-red-500">*</span>
                </label>

                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`mt-1 border-2 border-dashed rounded-lg transition-all ${isDragging
                    ? 'border-purple-500 bg-purple-900/20'
                    : selectedFile
                      ? 'border-green-500 bg-green-900/10'
                      : fileError
                        ? 'border-red-500 bg-red-900/10'
                        : 'border-gray-600 hover:border-gray-500'
                    }`}
                >
                  <label
                    htmlFor="file-upload"
                    className="flex flex-col items-center justify-center px-6 py-10 cursor-pointer"
                  >
                    {!selectedFile ? (
                      <>
                        <UploadCloud className="h-12 w-12 text-gray-400 mb-3" />
                        <div className="text-center">
                          <p className="text-sm text-purple-400 font-medium">
                            Click to upload or drag and drop
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            PDF, DOCX, PPTX up to 10MB
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="w-full">
                        <div className="flex items-center justify-between bg-gray-700 rounded-lg p-4">
                          <div className="flex items-center space-x-3">
                            <FileText className="h-8 w-8 text-purple-400" />
                            <div>
                              <p className="text-sm font-medium text-white">
                                {selectedFile.name}
                              </p>
                              <p className="text-xs text-gray-400">
                                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              handleRemoveFile();
                            }}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <X className="h-5 w-5" />
                          </button>
                        </div>
                        <p className="text-xs text-green-400 text-center mt-2">
                          ✓ File ready to upload
                        </p>
                      </div>
                    )}
                    <input
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      accept=".pdf,.docx,.pptx,.doc,.ppt"
                      className="sr-only"
                      onChange={(e) => handleFileSelect(e.target.files[0])}
                    />
                  </label>
                </div>

                {fileError && (
                  <p className="text-red-400 text-sm mt-2">
                    ⚠️ {fileError}
                  </p>
                )}
              </div>

              {/* File Name */}
              <div>
                <label htmlFor="fileName" className="block text-sm font-medium text-gray-300 mb-2">
                  File Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="fileName"
                  name="fileName"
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
                  name="description"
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
                  <div className="w-32 h-44 bg-gray-700 rounded-md flex items-center justify-center overflow-hidden">
                    {coverImage ? (
                      <img src={coverImage} alt="Cover preview" className="w-full h-full object-cover" />
                    ) : (
                      <FileText className="w-12 h-12 text-gray-500" />
                    )}
                  </div>
                  <div className="flex-1 flex flex-col justify-center space-y-3">
                    <label htmlFor="cover-upload">
                      <span className="bg-gray-700 hover:bg-gray-600 text-white py-3 px-4 rounded-lg transition-colors cursor-pointer inline-block text-center">
                        Upload Cover
                      </span>
                    </label>
                    <input
                      id="cover-upload"
                      type="file"
                      accept="image/jpeg,image/png"
                      className="sr-only"
                      onChange={handleCoverImageSelect}
                    />
                    <div className="text-xs text-gray-400">
                      <p>Recommended:</p>
                      <p>600x800px</p>
                      <p>JPG, PNG up to 2MB</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
                >
                  <option value="">Select Subject</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Physics">Physics</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Statistics">Statistics</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Year */}
              <div>
                <label htmlFor="year" className="block text-sm font-medium text-gray-300 mb-2">
                  Year
                </label>
                <select
                  id="year"
                  name="year"
                  className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
                >
                  <option>Select Year</option>
                  <option>Bachelor's degree, 1st year</option>
                  <option>Bachelor's degree, 2nd year</option>
                  <option>Bachelor's degree, 3rd year</option>
                  <option>Bachelor's degree, 4th year</option>
                </select>
              </div>

              {/* Custom Subject - แสดงเมื่อเลือก Other */}
              {selectedSubject === 'Other' && (
                <div>
                  <label htmlFor="customSubject" className="block text-sm font-medium text-gray-300 mb-2">
                    Specify Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="customSubject"
                    name="customSubject"
                    placeholder="e.g., Biology, Chemistry, History..."
                    className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required={selectedSubject === 'Other'}
                  />
                </div>
              )}

              {/* Price */}
              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-300 mb-2">
                  Price ($) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    id="price"
                    name="price"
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
};

export default UploadSheet;