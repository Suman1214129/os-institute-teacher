import { Suspense } from 'react'
import { Metadata } from 'next'
import dynamic from 'next/dynamic'
import SubjectSelectionPage from '@/components/dashboard/teacher/SubjectSelectionPage'
import LoadingSpinner from '@/components/dashboard/shared/LoadingSpinner'

const DashboardLayout = dynamic(() => import('@/components/dashboard/shared/DashboardLayout'), {
  ssr: true,
  loading: () => <LoadingSpinner />
})

export const metadata: Metadata = {
  title: 'Subject Analytics | Osmium AI Institute',
  description: 'Teacher subject selection for analytics',
  robots: 'noindex, nofollow',
}

export default function Analytics1() {
  return (
    <DashboardLayout userType="teacher">
      <Suspense fallback={<LoadingSpinner />}>
        <SubjectSelectionPage />
      </Suspense>
    </DashboardLayout>
  )
}