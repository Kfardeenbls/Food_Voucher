"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "./Header";
import FormSections from "./FormSections";
import Modal from "./Modal";
import type { DynamicField } from "@/lib/types";
import { useVoucher } from "@/context/VoucherContext";

export default function FormSetupPage() {
  const router = useRouter();
  const { mode, dateData, mainFormData, additionalCostData } = useVoucher();
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [showValidationModal, setShowValidationModal] = useState(false);

  const isFormValid = useMemo(() => {
    // Validates that at least one form field has a value to enable continuation
    const hasDate = Boolean(dateData.month && dateData.year);
    const hasMainForm = mainFormData.some(
      (field: DynamicField) => field.value.trim() !== "",
    );

    const hasAdditionalCost = additionalCostData.some(
      (field: DynamicField) => field.value.trim() !== "",
    );

    return hasDate && (hasMainForm || hasAdditionalCost);
  }, [dateData, mainFormData, additionalCostData]);

  const collectValidationErrors = () => {
    // Collects all missing field labels for user feedback in validation modal
    const missingFields: string[] = [];

    mainFormData.forEach((field: DynamicField, index: number) => {
      if (!field.label.trim() || !field.value.trim()) {
        missingFields.push(
          field.label.trim() ? field.label : `Unnamed Field (Row ${index + 1})`,
        );
      }
    });

    additionalCostData.forEach((field: DynamicField, index: number) => {
      if (!field.label.trim() || !field.value.trim()) {
        missingFields.push(
          field.label.trim() ? field.label : `Unnamed Field (Row ${index + 1})`,
        );
      }
    });

    return missingFields;
  };

  const handleContinue = () => {
    // Validates form and navigates to final page or shows validation errors
    if (!mode) return;

    const missingFields = collectValidationErrors();
    if (missingFields.length > 0) {
      setValidationErrors(missingFields);
      setShowValidationModal(true);
      return;
    }

    router.push(
      mode === "existing" ? "/voucher/existing/final" : "/voucher/new/final",
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <Header />

      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="mb-8 bg-slate-800 border border-slate-700 rounded-2xl shadow-sm p-6">
          <h1 className="text-3xl font-semibold text-slate-100 mb-3">
            📝 Voucher Setup
          </h1>
          <p className="text-slate-400">
            Complete the form setup before continuing to the voucher page.
          </p>
        </div>

        <FormSections />

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleContinue}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white px-6 py-2 rounded-xl mt-6 transition"
            disabled={!isFormValid || !mode}
          >
            Continue
          </button>
        </div>

        {showValidationModal && (
          <Modal
            open={showValidationModal}
            onClose={() => setShowValidationModal(false)}
            title="Validation Error"
          >
            <div className="bg-slate-900 border border-red-600 rounded-xl p-4 text-red-300">
              <p className="mb-3 text-slate-100 font-medium">
                Please fill the following fields:
              </p>
              <ul className="list-disc list-inside space-y-1">
                {validationErrors.map((message, index) => (
                  <li key={`${message}-${index}`} className="text-slate-100">
                    {message}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setShowValidationModal(false)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl"
              >
                OK
              </button>
            </div>
          </Modal>
        )}

        {!mode && (
          <p className="mt-4 text-sm text-amber-300">
            Please return to the dashboard and select a voucher type first.
          </p>
        )}
      </main>
    </div>
  );
}
