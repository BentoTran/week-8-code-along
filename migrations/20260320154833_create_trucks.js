/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.raw("create type truck_status as enum('open', 'closed', 'orbiting')")
        .then(()=>{
            return knex.schema.createTable('trucks', (table) => {
                table.increments('id');
                table.string('name').notNullable();
                table.string('cuisine').notNullable();
                table.text('description');
                table.decimal('rating', 3,2).defaultTo(0);
                table.integer('planet_id').unsigned().notNullable();
                table.integer('owner_id').unsigned().notNullable();

                table.enu(
                    "status", null, {
                        useNative: true,
                        existingType: true,
                        enumName: 'truck_status'
                    }
                )
                    .defaultTo('orbiting')

                table
          .foreign('planet_id')
          .references('id').inTable('planets')
          .onDelete('CASCADE')

      table
          .foreign('owner_id')
          .references('id').inTable('users')
          .onDelete('CASCADE')
    })

  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
    return knex.schema
        .dropTableIfExists('trucks')
        .then(() => knex.raw("drop type if exists truck_status"));
};
