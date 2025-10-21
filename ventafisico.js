db.ventafisico.insertMany([
  {
    _id: ObjectId,
    cliente_id: ObjectId("ID_CLIENTE_JUAN"),
    empleado_id: ObjectId("ID_EMPLEADO_ANA"),
    totalproducto: 1,
    montototal: 999.99,
    tipodocumento: "Boleta",
    numerodocumento: "001-000001",
    fecharegistro: new Date(),
    detalles: [
      {
        producto_id: ObjectId("ID_PRODUCTO_IPHONE"),
        cantidad: 1,
        total: 999.99,
        fecharegistro: new Date()
      }
    ]
  }
])