"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.permissions = exports.Role = void 0;
var Role;
(function (Role) {
    Role["customer"] = "customer";
    Role["admin"] = "admin";
    Role["seller"] = "seller";
})(Role || (exports.Role = Role = {}));
var Resource;
(function (Resource) {
    Resource["user"] = "users";
    Resource["auth"] = "auth";
    Resource["profile"] = "profiles";
    Resource["address"] = "addresses";
    Resource["category"] = "categories";
    Resource["subCategory"] = "subCategories";
    Resource["product"] = "products";
    Resource["order"] = "orders";
    Resource["invoice"] = "invoices";
    Resource["payment"] = "payments";
    Resource["delivery"] = "deliveries";
    Resource["role"] = "roles";
})(Resource || (Resource = {}));
var Method;
(function (Method) {
    Method["create"] = "create";
    Method["update"] = "update";
    Method["get"] = "get";
    Method["delete"] = "delete";
})(Method || (Method = {}));
exports.permissions = [
    {
        role: Role.customer,
        resources: [
            {
                resource: Resource.user,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.update,
                    },
                ]
            },
            {
                resource: Resource.auth,
                authorize: [
                    {
                        name: Method.create,
                    },
                    {
                        name: Method.update,
                    },
                ]
            },
            {
                resource: Resource.profile,
                authorize: [
                    {
                        name: Method.update,
                    },
                    {
                        name: Method.get,
                    },
                ]
            },
            {
                resource: Resource.address,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.update,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create
                    }
                ]
            },
            {
                resource: Resource.product,
                authorize: [
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.get,
                    },
                ]
            },
            {
                resource: Resource.order,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create
                    }
                ]
            },
            {
                resource: Resource.payment,
                authorize: [
                    {
                        name: Method.create
                    }
                ]
            },
            {
                resource: Resource.delivery,
                authorize: [
                    {
                        name: Method.get
                    }
                ]
            },
            {
                resource: Resource.invoice,
                authorize: [
                    {
                        name: Method.get
                    }
                ]
            },
        ]
    },
    {
        role: Role.seller,
        resources: [
            {
                resource: Resource.user,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.update,
                    },
                    {
                        name: Method.get,
                    },
                ]
            },
            {
                resource: Resource.auth,
                authorize: [
                    {
                        name: Method.update,
                    },
                ]
            },
            {
                resource: Resource.profile,
                authorize: [
                    {
                        name: Method.update,
                    },
                    {
                        name: Method.get,
                    },
                ]
            },
            {
                resource: Resource.address,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.update,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create
                    }
                ]
            },
            {
                resource: Resource.product,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.update,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create
                    }
                ]
            },
            {
                resource: Resource.order,
                authorize: [
                    {
                        name: Method.get,
                    },
                ]
            },
            {
                resource: Resource.invoice,
                authorize: [
                    {
                        name: Method.get
                    }
                ]
            },
            {
                resource: Resource.payment,
                authorize: [
                    {
                        name: Method.get
                    }
                ]
            },
            {
                resource: Resource.delivery,
                authorize: [
                    {
                        name: Method.get
                    }
                ]
            },
        ]
    },
    {
        role: Role.admin,
        resources: [
            {
                resource: Resource.user,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create,
                    },
                    {
                        name: Method.update,
                    },
                ]
            },
            {
                resource: Resource.auth,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create,
                    },
                    {
                        name: Method.update,
                    },
                ]
            },
            {
                resource: Resource.profile,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create,
                    },
                    {
                        name: Method.update,
                    },
                ]
            },
            {
                resource: Resource.address,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.update,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create
                    }
                ]
            },
            {
                resource: Resource.product,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create,
                    },
                    {
                        name: Method.update,
                    },
                ]
            },
            {
                resource: Resource.order,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create
                    }
                ]
            },
            {
                resource: Resource.payment,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create,
                    },
                    {
                        name: Method.update,
                    },
                ]
            },
            {
                resource: Resource.delivery,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create,
                    },
                    {
                        name: Method.update,
                    },
                ]
            },
            {
                resource: Resource.invoice,
                authorize: [
                    {
                        name: Method.delete,
                    },
                    {
                        name: Method.get,
                    },
                    {
                        name: Method.create,
                    },
                    {
                        name: Method.update,
                    },
                ]
            },
        ]
    },
];
//# sourceMappingURL=permissions.js.map