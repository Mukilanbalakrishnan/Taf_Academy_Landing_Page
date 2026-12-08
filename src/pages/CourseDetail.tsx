import React from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import { CourseDetailLayout } from '@/components/courses/CourseDetailLayout';
import { COURSES } from '@/data/courses';
import type { CourseDetail as CourseType } from '@/data/courses';

interface CourseDetailPageProps {
  onOpenEnquiry: (courseName?: string) => void;
  overrideSlug?: string;
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({
  onOpenEnquiry,
  overrideSlug,
}) => {
  const { category, slug } = useParams<{ category?: string; slug?: string }>();
  const location = useLocation();

  let course: CourseType | undefined;
  if (overrideSlug) {
    course = COURSES.find((item) => item.slug === overrideSlug || item.id === overrideSlug);
  } else if (slug) {
    course = COURSES.find((item) => item.slug === slug || item.id === `${category}-${slug}`);
  } else {
    course = COURSES.find((item) => item.route === location.pathname);
  }

  if (!course) {
    const lastSegment = location.pathname.split('/').filter(Boolean).at(-1);
    course = COURSES.find((item) => item.slug === lastSegment || item.id === lastSegment);
  }

  if (!course) {
    return <Navigate to="/courses" replace />;
  }

  const relatedCourses = COURSES.filter(
    (item) => item.id !== course.id && (item.category === course.category || item.category === 'TNPSC'),
  ).slice(0, 3);

  return (
    <CourseDetailLayout
      course={course}
      relatedCourses={relatedCourses}
      onOpenEnquiry={onOpenEnquiry}
    />
  );
};
