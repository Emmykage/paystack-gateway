import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
  tableName: 'donations',
  timestamps: true,  // Optional: Adjust according to your need
})
export class Donation extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  email!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  paymentReference!: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  amount!: number;
}
