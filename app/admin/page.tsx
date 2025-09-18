import { ChartAreaInteractive } from '@/components/sidebar/chart-area-interactive'
import { DataTable } from '@/components/sidebar/data-table'
import { SectionCards } from '@/components/sidebar/section-cards'
import React from 'react'
import data from "./data.json"

function page() {
  return (
    <>
     <SectionCards />
              <div className="px-4 lg:px-6">
                <ChartAreaInteractive />
              </div>
              <DataTable data={data} />
    </>
  )
}

export default page