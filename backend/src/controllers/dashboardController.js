const { pool } = require('../config/db');

exports.getOverview = async (_req, res, next) => {
  try {
    const [
      [[courseCount]],
      [[projectCount]],
      [[serviceEnqCount]],
      [[courseEnqCount]],
      [studentMetric],
      [recentService],
      [recentCourse],
    ] = await Promise.all([
      pool.execute('SELECT COUNT(*) AS total FROM courses'),
      pool.execute('SELECT COUNT(*) AS total FROM projects'),
      pool.execute('SELECT COUNT(*) AS total FROM service_enquiries'),
      pool.execute('SELECT COUNT(*) AS total FROM course_enquiries'),
      pool.execute("SELECT numeric_value FROM achievements WHERE metric_key = 'students_completed' LIMIT 1"),
      pool.execute("SELECT id, full_name AS name, whatsapp_number AS phone, service_required AS topic, status, created_at, 'Service' AS type FROM service_enquiries ORDER BY created_at DESC LIMIT 5"),
      pool.execute("SELECT id, full_name AS name, whatsapp_number AS phone, interested_course AS topic, status, created_at, 'Course' AS type FROM course_enquiries ORDER BY created_at DESC LIMIT 5"),
    ]);

    const recentEnquiries = [...recentService, ...recentCourse]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 8);

    res.json({
      totalStudents: studentMetric[0] ? Number(studentMetric[0].numeric_value) : 0,
      totalCourses: courseCount.total,
      totalProjects: projectCount.total,
      serviceEnquiries: serviceEnqCount.total,
      courseEnquiries: courseEnqCount.total,
      totalEnquiries: serviceEnqCount.total + courseEnqCount.total,
      recentEnquiries,
    });
  } catch (err) { next(err); }
};
