// สร้างคลาส Course
class Course {
	name: string;
	grade: number;
	constructor(name: string, grade: number) {
		this.name = name;
		this.grade = grade;
	}
}

// สร้างคลาส Student
class Student {
	studentID: string;
	name: string;
	courses: Course[];

	constructor(studentID: string, name: string, courses: Course[] = []) {
		this.studentID = studentID;
		this.name = name;
		this.courses = courses;
	}

	addCourse(course: Course) {
		this.courses.push(course);
	}

	getAverage(): number {
		if (this.courses.length === 0) return 0;
		const total = this.courses.reduce((sum, c) => sum + c.grade, 0);
		return total / this.courses.length;
	}

	printInfo() {
		console.log(`StudentID: ${this.studentID}, Name: ${this.name}`);
		console.log('Courses:');
		this.courses.forEach((c, idx) => {
			console.log(`  ${idx + 1}. ${c.name} - Grade: ${c.grade}`);
		});
		console.log(`Average Grade: ${this.getAverage().toFixed(2)}`);
		console.log('--------------------------');
	}
}

// สร้างข้อมูลนักศึกษา 3 คน คนละ 4 รายวิชา
const students: Student[] = [
	new Student('S001', 'Alice', [
		new Course('Math', 3.5),
		new Course('Physics', 3.0),
		new Course('Chemistry', 2.5),
		new Course('English', 4.0)
	]),
	new Student('S002', 'Bob', [
		new Course('Math', 2.0),
		new Course('Physics', 2.5),
		new Course('Chemistry', 3.0),
		new Course('English', 3.5)
	]),
	new Student('S003', 'Charlie', [
		new Course('Math', 4.0),
		new Course('Physics', 3.5),
		new Course('Chemistry', 3.0),
		new Course('English', 2.5)
	])
];

// แสดงผลข้อมูลของนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย
console.log('ข้อมูลนักศึกษาทุกคน (ก่อนเพิ่มรายวิชา)');
students.forEach(s => s.printInfo());

// เพิ่มรายวิชาและเกรด คนละ 1 รายวิชา
students[0].addCourse(new Course('Biology', 3.0));
students[1].addCourse(new Course('Biology', 2.5));
students[2].addCourse(new Course('Biology', 4.0));

// แสดงผลข้อมูลของนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย (หลังเพิ่มรายวิชา)
console.log('ข้อมูลนักศึกษาทุกคน (หลังเพิ่มรายวิชา)');
students.forEach(s => s.printInfo());


 


