import React from 'react'
import PageHeader from '@/components/shared/pageHeader/PageHeader'
import AddServices from '@/components/categories/addServises'

const servicesCreate = () => {
    return (
        <>
            <PageHeader>
                {/* <PaymentHeader /> */}
            </PageHeader>
            <div className='main-content'>
                <div className='row'>
                    {/* <PaymentTable /> */}
                    <AddServices />
                </div>
            </div>
        </>
    )
}

export default servicesCreate