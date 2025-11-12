import User from './User.js';
import Report from './Report.js';
import Product from './Product.js';


export default function initModels() {
// User <-> Report (one-to-many)
User.hasMany(Report, { foreignKey: 'userId', onDelete: 'CASCADE' });
Report.belongsTo(User, { foreignKey: 'userId' });


// Example: User <-> Product (one-to-many) if needed
User.hasMany(Product, { foreignKey: 'userId' });
Product.belongsTo(User, { foreignKey: 'userId' });
}



// Student.belongsToMany(Course, {
//   through: 'StudentCourse',
//   foreignKey: 'studentId'
// });

// Course.belongsToMany(Student, {
//   through: 'StudentCourse',
//   foreignKey: 'courseId'
// });
