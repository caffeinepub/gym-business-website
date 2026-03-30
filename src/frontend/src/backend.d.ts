import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    name: string;
    createdAt: bigint;
    category: string;
    price: bigint;
}
export interface Category {
    name: string;
    createdAt: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(name: string, category: string, price: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createCategory(name: string): Promise<void>;
    getAllCategories(): Promise<Array<Category>>;
    getAllProducts(): Promise<Array<Product>>;
    getCallerUserRole(): Promise<UserRole>;
    getPersistentValue(key: string): Promise<string | null>;
    getProductsByCategory(categoryName: string): Promise<Array<Product>>;
    getProductsByCategorySorted(categoryName: string): Promise<Array<Product>>;
    isCallerAdmin(): Promise<boolean>;
    updatePersistentValue(key: string, value: string): Promise<void>;
}
