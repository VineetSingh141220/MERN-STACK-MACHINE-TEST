"use client";

import React, { useState, useEffect } from "react";
import { Plus, Trash2, Upload, Calendar, CheckCircle2, X } from "lucide-react";
import axios from "axios";
import { toast, Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

interface Document {
  id: string;
  name: string;
  type: string;
  file: File | null;
}

export default function Home() {
  // Main form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dateOfBirth: "",
    residentialAddress: {
      street: "",
      state: "",
    },
    permanentAddress: {
      street: "",
      state: "",
    },
    sameAsResidential: false,
  });

  // Documents state
  const [documents, setDocuments] = useState<Document[]>([
    { id: Math.random().toString(), name: "", type: "", file: null },
    { id: Math.random().toString(), name: "", type: "", file: null },
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Sync permanent address if checkbox is checked
  useEffect(() => {
    if (formData.sameAsResidential) {
      setFormData((prev) => ({
        ...prev,
        permanentAddress: { ...prev.residentialAddress },
      }));
    }
  }, [formData.sameAsResidential, formData.residentialAddress]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name.includes(".")) {
      const [section, field] = name.split(".");
      setFormData((prev: any) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      sameAsResidential: e.target.checked,
    }));
  };

  // Document handlers
  const handleDocChange = (id: string, field: string, value: any) => {
    setDocuments((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, [field]: value } : doc))
    );
  };

  const addDocument = () => {
    if (documents.length < 5) {
      setDocuments((prev) => [
        ...prev,
        { id: Math.random().toString(), name: "", type: "", file: null },
      ]);
    } else {
      toast.error("Maximum 5 documents allowed");
    }
  };

  const removeDocument = (id: string) => {
    if (documents.length > 2) {
      setDocuments((prev) => prev.filter((doc) => doc.id !== id));
    } else {
      toast.error("At least 2 documents are required");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validations
    if (documents.some((doc) => !doc.name || !doc.type || !doc.file)) {
      toast.error("Please fill all document fields and upload files");
      return;
    }

    // Age validation
    const dob = new Date(formData.dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    if (age < 18) {
      toast.error("Candidate must be at least 18 years old");
      return;
    }

    setIsLoading(true);

    try {
      const submitData = new FormData();
      submitData.append("firstName", formData.firstName);
      submitData.append("lastName", formData.lastName);
      submitData.append("email", formData.email);
      submitData.append("dateOfBirth", formData.dateOfBirth);
      submitData.append("residentialAddress", JSON.stringify(formData.residentialAddress));
      submitData.append("sameAsResidential", String(formData.sameAsResidential));

      if (!formData.sameAsResidential) {
        submitData.append("permanentAddress", JSON.stringify(formData.permanentAddress));
      }

      // Append documents
      documents.forEach((doc) => {
        if (doc.file) {
          submitData.append("documents", doc.file);
        }
      });

      const response = await axios.post("http://localhost:5000/api/candidates/submit", submitData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data.success) {
        setShowSuccess(true);
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          dateOfBirth: "",
          residentialAddress: { street: "", state: "" },
          permanentAddress: { street: "", state: "" },
          sameAsResidential: false,
        });
        setDocuments([
          { id: Math.random().toString(), name: "", type: "", file: null },
          { id: Math.random().toString(), name: "", type: "", file: null },
        ]);

        // Auto hide success modal after 5 seconds
        setTimeout(() => setShowSuccess(false), 5000);
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong during submission");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 md:px-0 bg-[#353535] flex items-center justify-center">
      <Toaster position="top-right" />
      <div className="max-w-4xl w-full bg-[#BFBFBF] p-4 shadow-xl">
        <div className="bg-[#D9D9D9] p-12 shadow-inner">
          <h1 className="text-3xl font-bold text-center text-black mb-14 uppercase">
            MERN STACK MACHINE TEST
          </h1>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Row 1: First Name & Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">
                  First Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Enter your first name here.."
                  className="p-2 border border-gray-400 rounded-sm bg-white focus:border-black transition-all text-sm"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">
                  Last Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter your last name here.."
                  className="p-2 border border-gray-400 rounded-sm bg-white focus:border-black transition-all text-sm"
                  required
                />
              </div>
            </div>

            {/* Row 2: E-mail & DOB */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">
                  E-mail<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="ex: myname@example.com"
                  className="p-2 border border-gray-400 bg-white focus:border-black transition-all text-sm h-10"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">
                  Date of Birth<span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={formData.dateOfBirth ? "date" : "text"}
                    onFocus={(e) => (e.target.type = "date")}
                    onBlur={(e) => !formData.dateOfBirth && (e.target.type = "text")}
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    placeholder="Date of Birth"
                    className="w-full p-2 border border-gray-400 bg-white focus:border-black transition-all text-sm h-10"
                    required
                  />
                  <Calendar className="absolute right-2 top-3 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
                <p className="text-[10px] text-gray-600 mt-1 font-medium">(Min. age should be 18 Years)</p>
              </div>
            </div>

            {/* Residential Address */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700">Residential Address</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-sm">
                    Street 1<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="residentialAddress.street"
                    value={formData.residentialAddress.street}
                    onChange={handleInputChange}
                    className="p-2 border border-gray-400 bg-white focus:border-black transition-all text-sm h-10"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm">
                    Street 2<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="residentialAddress.state"
                    value={formData.residentialAddress.state}
                    onChange={handleInputChange}
                    className="p-2 border border-gray-400 bg-white focus:border-black transition-all text-sm h-10"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Same as Residential Checkbox */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="sameAsResidential"
                checked={formData.sameAsResidential}
                onChange={handleCheckboxChange}
                className="w-4 h-4 border-gray-400 rounded cursor-pointer accent-black"
              />
              <label htmlFor="sameAsResidential" className="text-sm font-medium cursor-pointer">
                Same as Residential Address
              </label>
            </div>

            {/* Permanent Address */}
            <div className={`space-y-4 transition-all duration-300 ${formData.sameAsResidential ? 'pointer-events-none' : ''}`}>
              <h3 className="font-semibold text-gray-700">Permanent Address</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-sm">Street 1</label>
                  <input
                    type="text"
                    name="permanentAddress.street"
                    value={formData.permanentAddress.street}
                    onChange={handleInputChange}
                    className="p-2 border border-gray-400 bg-white focus:border-black transition-all text-sm h-10"
                    readOnly={formData.sameAsResidential}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm">Street 2</label>
                  <input
                    type="text"
                    name="permanentAddress.state"
                    value={formData.permanentAddress.state}
                    onChange={handleInputChange}
                    className="p-2 border border-gray-400 bg-white focus:border-black transition-all text-sm h-10"
                    readOnly={formData.sameAsResidential}
                  />
                </div>
              </div>
            </div>

            {/* Upload Documents Section */}
            <div className="space-y-6">
              <h3 className="font-semibold text-gray-700">Upload Documents</h3>
              {documents.map((doc, index) => (
                <div key={doc.id} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] items-start gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold">
                      File Name<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={doc.name}
                      onChange={(e) => handleDocChange(doc.id, "name", e.target.value)}
                      className="p-2 border border-gray-400 rounded-sm bg-white focus:border-black transition-all text-xs h-10"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold">
                      Type of File<span className="text-red-500">*</span>
                    </label>
                    <div className="flex flex-col">
                      <select
                        value={doc.type}
                        onChange={(e) => handleDocChange(doc.id, "type", e.target.value)}
                        className="p-2 border border-gray-400 rounded-sm bg-white focus:border-black transition-all text-xs h-10"
                        required
                      >
                        <option value="">Select type</option>
                        <option value="image/jpeg">image/jpeg</option>
                        <option value="image/png">image/png</option>
                        <option value="application/pdf">application/pdf</option>
                      </select>
                      <p className="text-[10px] text-gray-500 mt-0.5 font-medium leading-none py-1">(image, pdf..)</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold">
                      Upload Document<span className="text-red-500">*</span>
                    </label>
                    <div className="relative h-10">
                      <input
                        type="file"
                        onChange={(e) => handleDocChange(doc.id, "file", e.target.files?.[0] || null)}
                        className="absolute inset-0 opacity-0 cursor-pointer z-10 w-full h-full"
                        accept=".jpg,.jpeg,.png,.pdf"
                        required={!doc.file}
                      />
                      <div className="flex items-center justify-between p-2 border border-gray-400 rounded-sm bg-white text-xs h-full w-full">
                        <span className="text-gray-500 truncate max-w-[150px]">
                          {doc.file ? doc.file.name : "No file chosen"}
                        </span>
                        <Upload className="w-4 h-4 text-gray-600 flex-shrink-0" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center pt-6">
                    {index === 0 ? (
                      <button
                        type="button"
                        onClick={addDocument}
                        className="p-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors h-10 w-10 flex items-center justify-center"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => removeDocument(doc.id)}
                        className="p-2 border border-gray-400 rounded-md hover:bg-red-50 transition-colors group h-10 w-10 flex items-center justify-center"
                      >
                        <Trash2 className="w-5 h-5 text-gray-600 group-hover:text-red-500" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Submit Button */}
            <div className="pt-8 flex justify-center">
              <button
                type="submit"
                disabled={isLoading}
                className="px-16 py-3 bg-[#262626] text-white text-xl font-medium rounded-sm hover:bg-black transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                {isLoading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center relative overflow-hidden"
            >
              <button
                onClick={() => setShowSuccess(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-12 h-12 text-green-500" />
              </motion.div>

              <h2 className="text-2xl font-bold text-gray-800 mb-2">Success!</h2>
              <p className="text-gray-600 mb-8">
                Your candidate registration form has been submitted successfully.
              </p>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowSuccess(false)}
                className="w-full py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors shadow-lg shadow-green-200"
              >
                Great!
              </motion.button>

              {/* Confetti-like decoration circles */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-green-50 rounded-full -z-10" />
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-green-50 rounded-full -z-10" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
