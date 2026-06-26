/* eslint-disable */

// @ts-nocheck

// noinspection JSUnusedGlobalSymbols

// This file is the TanStack Router route tree for JODAMID (CSR/SPA mode).

import { Route as rootRouteImport } from './routes/__root'
import { Route as SearchRouteImport } from './routes/search'
import { Route as CheckoutRouteImport } from './routes/checkout'
import { Route as CatalogRouteImport } from './routes/catalog'
import { Route as CartRouteImport } from './routes/cart'
import { Route as AdminRouteImport } from './routes/admin'
import { Route as IndexRouteImport } from './routes/index'
import { Route as AdminIndexRouteImport } from './routes/admin.index'
import { Route as ProductIdRouteImport } from './routes/product.$id'
import { Route as AdminSalesRouteImport } from './routes/admin.sales'
import { Route as AdminProductsRouteImport } from './routes/admin.products'
import { Route as AdminOrdersRouteImport } from './routes/admin.orders'
import { Route as AdminCustomersRouteImport } from './routes/admin.customers'
import { Route as AccountSignupRouteImport } from './routes/account.signup'
import { Route as AccountResetPasswordRouteImport } from './routes/account.reset-password'
import { Route as AccountOrdersRouteImport } from './routes/account.orders'
import { Route as AccountLoginRouteImport } from './routes/account.login'
import { Route as AccountAddressesRouteImport } from './routes/account.addresses'

const SearchRoute = SearchRouteImport.update({
  id: '/search', path: '/search', getParentRoute: () => rootRouteImport,
} as any)
const CheckoutRoute = CheckoutRouteImport.update({
  id: '/checkout', path: '/checkout', getParentRoute: () => rootRouteImport,
} as any)
const CatalogRoute = CatalogRouteImport.update({
  id: '/catalog', path: '/catalog', getParentRoute: () => rootRouteImport,
} as any)
const CartRoute = CartRouteImport.update({
  id: '/cart', path: '/cart', getParentRoute: () => rootRouteImport,
} as any)
const AdminRoute = AdminRouteImport.update({
  id: '/admin', path: '/admin', getParentRoute: () => rootRouteImport,
} as any)
const IndexRoute = IndexRouteImport.update({
  id: '/', path: '/', getParentRoute: () => rootRouteImport,
} as any)
const AdminIndexRoute = AdminIndexRouteImport.update({
  id: '/', path: '/', getParentRoute: () => AdminRoute,
} as any)
const ProductIdRoute = ProductIdRouteImport.update({
  id: '/product/$id', path: '/product/$id', getParentRoute: () => rootRouteImport,
} as any)
const AdminSalesRoute = AdminSalesRouteImport.update({
  id: '/sales', path: '/sales', getParentRoute: () => AdminRoute,
} as any)
const AdminProductsRoute = AdminProductsRouteImport.update({
  id: '/products', path: '/products', getParentRoute: () => AdminRoute,
} as any)
const AdminOrdersRoute = AdminOrdersRouteImport.update({
  id: '/orders', path: '/orders', getParentRoute: () => AdminRoute,
} as any)
const AdminCustomersRoute = AdminCustomersRouteImport.update({
  id: '/customers', path: '/customers', getParentRoute: () => AdminRoute,
} as any)
const AccountSignupRoute = AccountSignupRouteImport.update({
  id: '/account/signup', path: '/account/signup', getParentRoute: () => rootRouteImport,
} as any)
const AccountResetPasswordRoute = AccountResetPasswordRouteImport.update({
  id: '/account/reset-password', path: '/account/reset-password', getParentRoute: () => rootRouteImport,
} as any)
const AccountOrdersRoute = AccountOrdersRouteImport.update({
  id: '/account/orders', path: '/account/orders', getParentRoute: () => rootRouteImport,
} as any)
const AccountLoginRoute = AccountLoginRouteImport.update({
  id: '/account/login', path: '/account/login', getParentRoute: () => rootRouteImport,
} as any)
const AccountAddressesRoute = AccountAddressesRouteImport.update({
  id: '/account/addresses', path: '/account/addresses', getParentRoute: () => rootRouteImport,
} as any)

interface AdminRouteChildren {
  AdminCustomersRoute: typeof AdminCustomersRoute
  AdminOrdersRoute: typeof AdminOrdersRoute
  AdminProductsRoute: typeof AdminProductsRoute
  AdminSalesRoute: typeof AdminSalesRoute
  AdminIndexRoute: typeof AdminIndexRoute
}

const AdminRouteChildren: AdminRouteChildren = {
  AdminCustomersRoute,
  AdminOrdersRoute,
  AdminProductsRoute,
  AdminSalesRoute,
  AdminIndexRoute,
}
const AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren)

interface RootRouteChildren {
  IndexRoute: typeof IndexRoute
  AdminRoute: typeof AdminRouteWithChildren
  CartRoute: typeof CartRoute
  CatalogRoute: typeof CatalogRoute
  CheckoutRoute: typeof CheckoutRoute
  SearchRoute: typeof SearchRoute
  AccountAddressesRoute: typeof AccountAddressesRoute
  AccountLoginRoute: typeof AccountLoginRoute
  AccountOrdersRoute: typeof AccountOrdersRoute
  AccountResetPasswordRoute: typeof AccountResetPasswordRoute
  AccountSignupRoute: typeof AccountSignupRoute
  ProductIdRoute: typeof ProductIdRoute
}

const rootRouteChildren: RootRouteChildren = {
  IndexRoute,
  AdminRoute: AdminRouteWithChildren,
  CartRoute,
  CatalogRoute,
  CheckoutRoute,
  SearchRoute,
  AccountAddressesRoute,
  AccountLoginRoute,
  AccountOrdersRoute,
  AccountResetPasswordRoute,
  AccountSignupRoute,
  ProductIdRoute,
}

export const routeTree = rootRouteImport
  ._addFileChildren(rootRouteChildren)
  ._addFileTypes<FileRouteTypes>()

export interface FileRouteTypes {
  fileRoutesByFullPath: FileRoutesByFullPath
  fullPaths: FullPaths
  fileRoutesByTo: FileRoutesByTo
  to: To
  id: Id
  fileRoutesById: FileRoutesById
}

interface FileRoutesByFullPath {
  '/': typeof IndexRoute
  '/admin': typeof AdminRouteWithChildren
  '/cart': typeof CartRoute
  '/catalog': typeof CatalogRoute
  '/checkout': typeof CheckoutRoute
  '/search': typeof SearchRoute
  '/account/addresses': typeof AccountAddressesRoute
  '/account/login': typeof AccountLoginRoute
  '/account/orders': typeof AccountOrdersRoute
  '/account/reset-password': typeof AccountResetPasswordRoute
  '/account/signup': typeof AccountSignupRoute
  '/product/$id': typeof ProductIdRoute
  '/admin/': typeof AdminIndexRoute
  '/admin/customers': typeof AdminCustomersRoute
  '/admin/orders': typeof AdminOrdersRoute
  '/admin/products': typeof AdminProductsRoute
  '/admin/sales': typeof AdminSalesRoute
}

type FullPaths = keyof FileRoutesByFullPath

interface FileRoutesByTo {
  '/': typeof IndexRoute
  '/cart': typeof CartRoute
  '/catalog': typeof CatalogRoute
  '/checkout': typeof CheckoutRoute
  '/search': typeof SearchRoute
  '/account/addresses': typeof AccountAddressesRoute
  '/account/login': typeof AccountLoginRoute
  '/account/orders': typeof AccountOrdersRoute
  '/account/reset-password': typeof AccountResetPasswordRoute
  '/account/signup': typeof AccountSignupRoute
  '/product/$id': typeof ProductIdRoute
  '/admin': typeof AdminIndexRoute
  '/admin/customers': typeof AdminCustomersRoute
  '/admin/orders': typeof AdminOrdersRoute
  '/admin/products': typeof AdminProductsRoute
  '/admin/sales': typeof AdminSalesRoute
}

type To = keyof FileRoutesByTo

type Id =
  | '__root__'
  | '/'
  | '/admin'
  | '/cart'
  | '/catalog'
  | '/checkout'
  | '/search'
  | '/account/addresses'
  | '/account/login'
  | '/account/orders'
  | '/account/reset-password'
  | '/account/signup'
  | '/product/$id'
  | '/admin/'
  | '/admin/customers'
  | '/admin/orders'
  | '/admin/products'
  | '/admin/sales'

interface FileRoutesById {
  '__root__': typeof rootRouteImport
  '/': typeof IndexRoute
  '/admin': typeof AdminRouteWithChildren
  '/cart': typeof CartRoute
  '/catalog': typeof CatalogRoute
  '/checkout': typeof CheckoutRoute
  '/search': typeof SearchRoute
  '/account/addresses': typeof AccountAddressesRoute
  '/account/login': typeof AccountLoginRoute
  '/account/orders': typeof AccountOrdersRoute
  '/account/reset-password': typeof AccountResetPasswordRoute
  '/account/signup': typeof AccountSignupRoute
  '/product/$id': typeof ProductIdRoute
  '/admin/': typeof AdminIndexRoute
  '/admin/customers': typeof AdminCustomersRoute
  '/admin/orders': typeof AdminOrdersRoute
  '/admin/products': typeof AdminProductsRoute
  '/admin/sales': typeof AdminSalesRoute
}

declare module '@tanstack/react-router' {
  interface FileRoutesByPath {
    '/': { id: '/'; path: '/'; fullPath: '/'; preLoaderRoute: typeof IndexRouteImport; parentRoute: typeof rootRouteImport }
    '/admin': { id: '/admin'; path: '/admin'; fullPath: '/admin'; preLoaderRoute: typeof AdminRouteImport; parentRoute: typeof rootRouteImport }
    '/cart': { id: '/cart'; path: '/cart'; fullPath: '/cart'; preLoaderRoute: typeof CartRouteImport; parentRoute: typeof rootRouteImport }
    '/catalog': { id: '/catalog'; path: '/catalog'; fullPath: '/catalog'; preLoaderRoute: typeof CatalogRouteImport; parentRoute: typeof rootRouteImport }
    '/checkout': { id: '/checkout'; path: '/checkout'; fullPath: '/checkout'; preLoaderRoute: typeof CheckoutRouteImport; parentRoute: typeof rootRouteImport }
    '/search': { id: '/search'; path: '/search'; fullPath: '/search'; preLoaderRoute: typeof SearchRouteImport; parentRoute: typeof rootRouteImport }
    '/account/addresses': { id: '/account/addresses'; path: '/account/addresses'; fullPath: '/account/addresses'; preLoaderRoute: typeof AccountAddressesRouteImport; parentRoute: typeof rootRouteImport }
    '/account/login': { id: '/account/login'; path: '/account/login'; fullPath: '/account/login'; preLoaderRoute: typeof AccountLoginRouteImport; parentRoute: typeof rootRouteImport }
    '/account/orders': { id: '/account/orders'; path: '/account/orders'; fullPath: '/account/orders'; preLoaderRoute: typeof AccountOrdersRouteImport; parentRoute: typeof rootRouteImport }
    '/account/reset-password': { id: '/account/reset-password'; path: '/account/reset-password'; fullPath: '/account/reset-password'; preLoaderRoute: typeof AccountResetPasswordRouteImport; parentRoute: typeof rootRouteImport }
    '/account/signup': { id: '/account/signup'; path: '/account/signup'; fullPath: '/account/signup'; preLoaderRoute: typeof AccountSignupRouteImport; parentRoute: typeof rootRouteImport }
    '/product/$id': { id: '/product/$id'; path: '/product/$id'; fullPath: '/product/$id'; preLoaderRoute: typeof ProductIdRouteImport; parentRoute: typeof rootRouteImport }
    '/admin/': { id: '/admin/'; path: '/'; fullPath: '/admin/'; preLoaderRoute: typeof AdminIndexRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/customers': { id: '/admin/customers'; path: '/customers'; fullPath: '/admin/customers'; preLoaderRoute: typeof AdminCustomersRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/orders': { id: '/admin/orders'; path: '/orders'; fullPath: '/admin/orders'; preLoaderRoute: typeof AdminOrdersRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/products': { id: '/admin/products'; path: '/products'; fullPath: '/admin/products'; preLoaderRoute: typeof AdminProductsRouteImport; parentRoute: typeof AdminRouteImport }
    '/admin/sales': { id: '/admin/sales'; path: '/sales'; fullPath: '/admin/sales'; preLoaderRoute: typeof AdminSalesRouteImport; parentRoute: typeof AdminRouteImport }
  }
}
