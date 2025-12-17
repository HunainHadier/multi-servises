import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import ServicesTable from '@/components/categories/servicesList'
import ServicesHeader from '@/components/categories/servisesHeader'
import Footer from '@/components/shared/Footer'

const PaymentList = () => {
    return (
        <>
            <PageHeader>
                <ServicesHeader />
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    <ServicesTable />
                </div>
            </div>
            <Footer/>
        </>
    )
}

export default PaymentList