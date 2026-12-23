import * as zod from 'zod';

export interface Supplier {
  id: string;
  name: string;
  contactName: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  createdAt: string;
}

/**
 * @summary List suppliers
 */
export const ListSuppliersQueryParams = zod.object({
  search: zod.coerce.string().optional(),
});

export const ListSuppliersResponseItem = zod.object({
  id: zod.string(),
  name: zod.string(),
  contactName: zod.string().nullish(),
  phone: zod.string().nullish(),
  email: zod.string().nullish(),
  address: zod.string().nullish(),
  createdAt: zod.coerce.date(),
});

export const ListSuppliersResponse = zod.array(ListSuppliersResponseItem);

/**
 * @summary Create a supplier
 */
export const CreateSupplierBody = zod.object({
  name: zod.string(),
  contactName: zod.string().optional(),
  phone: zod.string().optional(),
  email: zod.string().optional(),
  address: zod.string().optional(),
});

export type CreateSupplierInput = zod.infer<typeof CreateSupplierBody>;

/**
 * @summary Get a supplier
 */
export const GetSupplierParams = zod.object({
  id: zod.string().uuid(),
});

export const GetSupplierResponse = zod.object({
  id: zod.string(),
  name: zod.string(),
  contactName: zod.string().nullish(),
  phone: zod.string().nullish(),
  email: zod.string().nullish(),
  address: zod.string().nullish(),
  createdAt: zod.coerce.date(),
});

/**
 * @summary Update a supplier
 */
export const UpdateSupplierParams = zod.object({
  id: zod.string().uuid(),
});

export const UpdateSupplierBody = zod.object({
  name: zod.string().optional(),
  contactName: zod.string().optional(),
  phone: zod.string().optional(),
  email: zod.string().optional(),
  address: zod.string().optional(),
});

export type UpdateSupplierInput = zod.infer<typeof UpdateSupplierBody>;

export const UpdateSupplierResponse = zod.object({
  id: zod.string(),
  name: zod.string(),
  contactName: zod.string().nullish(),
  phone: zod.string().nullish(),
  email: zod.string().nullish(),
  address: zod.string().nullish(),
  createdAt: zod.coerce.date(),
});

/**
 * @summary Delete a supplier
 */
export const DeleteSupplierParams = zod.object({
  id: zod.string().uuid(),
});
