export enum Role {
    customer = "customer",
    admin = "admin",
    seller = "seller",
    storeKeeper = "storeKeeper",
    shopKeeper = "shopKeeper"
}

enum Resource {
    user = "users",
    auth = "auth",
    profile = "profiles",
    address = "addresses",
    category = "categories",
    subCategory = "subCategories",
    product = "products",
    order = "orders",
    invoice = "invoices",
    payment = "payments",
    delivery = "deliveries",
    color = "colors",
    location = "locations",
    role = "roles",
    ledger = "ledger",
    shop = "shop",
    variant = "variant",
    stock = "stock",
    unit = "units",
    warehouse = "warehouses",
    waste = "waste"
}

enum Method {
    create = "create",
    update = "update",
    get = "get",
    delete = "delete",
}


export const permissions = [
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
            {
                resource: Resource.stock,
                authorize: [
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
                resource: Resource.variant,
                authorize: [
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
            {
                resource: Resource.ledger,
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
                resource: Resource.shop,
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
                resource: Resource.color,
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
                resource: Resource.location,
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
                resource: Resource.stock,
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
                resource: Resource.unit,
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
                resource: Resource.variant,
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
                resource: Resource.warehouse,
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
                resource: Resource.waste,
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
    {
        role: Role.storeKeeper,
        resources: [
            {
                resource: Resource.user,
                authorize: [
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
                ]
            },
            {
                resource: Resource.profile,
                authorize: [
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
                        name: Method.get,
                    },
                    {
                        name: Method.create
                    }
                ]
            },
            {
                resource: Resource.delivery,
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
                resource: Resource.ledger,
                authorize: [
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
                resource: Resource.stock,
                authorize: [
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
                resource: Resource.unit,
                authorize: [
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
                resource: Resource.variant,
                authorize: [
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
                resource: Resource.warehouse,
                authorize: [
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
                resource: Resource.waste,
                authorize: [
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
    {
        role: Role.shopKeeper,
        resources: [
            {
                resource: Resource.user,
                authorize: [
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
                ]
            },
            {
                resource: Resource.profile,
                authorize: [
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
                        name: Method.get,
                    },
                    {
                        name: Method.create
                    }
                ]
            },
            {
                resource: Resource.delivery,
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
                resource: Resource.ledger,
                authorize: [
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
                resource: Resource.stock,
                authorize: [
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
                resource: Resource.unit,
                authorize: [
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
                resource: Resource.variant,
                authorize: [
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
                resource: Resource.shop,
                authorize: [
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
                resource: Resource.waste,
                authorize: [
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
]