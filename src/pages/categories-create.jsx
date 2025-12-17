import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import AddCategories from '@/components/categories/addCategories'

const PaymentCreate = () => {
    return (
        <>
            <PageHeader>
                {/* <PaymentHeader /> */}
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    {/* <PaymentTable /> */}
                    <AddCategories />
                </div>
            </div>
        </>
    )
}

export default PaymentCreate