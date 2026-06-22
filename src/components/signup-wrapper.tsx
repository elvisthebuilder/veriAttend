'use client';

import React, { Suspense } from 'react';
import SignUpForm from './signupform';

interface SignUpWrapperProps {
  institutions: any[];
  departments: any[];
  programs: any[];
  academicGroups: any[];
}

export default function SignUpWrapper({
  institutions,
  departments,
  programs,
  academicGroups,
}: SignUpWrapperProps) {
  return (
    <Suspense fallback={null}>
      <SignUpForm
        institutions={institutions}
        departments={departments}
        programs={programs}
        academicGroups={academicGroups}
      />
    </Suspense>
  );
}
