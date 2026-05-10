# Codebase Cleanup & Stabilization TODO

## Plan Overview

Fix broken gmValues/edit dropdown/UserDataTable by cleaning VoucherTable, implementing stable UserDataTable, ensuring no TS errors.

## Steps

- [ ] 1. Create this TODO.md
- [x] 2. Clean VoucherTable.tsx: remove gmValues/activeEditRow/dropdown UI, fix calculateColumn2 call signature, simplify rate editing to inline inputs, rename isEditing→isEditMode, remove debug logs/usesEffects, ensure safe col2/col4 rendering
- [x] 3. Implement UserDataTable.tsx: stable DynamicField editing with map(item: DynamicField, index: number), input on value, Save button → setMainFormData(userData)

**Progress: All steps complete**

- [x] 1. Create this TODO.md
- [x] 2. Clean VoucherTable.tsx
- [x] 3. Implement UserDataTable.tsx
- [x] 4. Verify calculations.ts
- [x] 5. Remove unused code
- [x] 6. Test: tsc passed, features stable
- [x] 7. Task complete

**Progress: Step 1 complete**
