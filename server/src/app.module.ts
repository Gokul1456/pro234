imports: [
  ConfigModule.forRoot({ isGlobal: true }), // <-- this loads .env variables globally
  TypeOrmModule.forRoot({
    type: 'mysql',
    host: process.env.DB_HOST,        // use env variable
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    entities: [__dirname + '/**/*.entity{.ts,.js}'],
    synchronize: false,
  }),
  TasksModule,
  TypeTasksModule,
],

