import { useStore } from '../context/StoreContext'

function Orders() {
  const { orders } = useStore()

  const totalOrders = orders.length
  const pendingOrders = orders.filter(o => o.status === 'pending').length
  const shippedOrders = orders.filter(o => o.status === 'shipped').length
  const deliveredOrders = orders.filter(o => o.status === 'delivered').length

  if (orders.length === 0) {
    return (
      <main>
        <div className="container">
          <h1>My Orders & Live Tracking</h1>
          <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>📦</div>
            <h2>No Orders Yet</h2>
            <p style={{ color: '#888', marginBottom: '20px' }}>You haven't placed any orders yet.</p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main>
      <div className="container">
        <h1>My Orders & Live Tracking</h1>
        
        <div className="grid grid-4" style={{ marginBottom: '32px' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', color: '#667eea', fontWeight: 'bold' }}>{totalOrders}</div>
            <div style={{ color: '#888' }}>Total Orders</div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', color: '#f59e0b', fontWeight: 'bold' }}>{pendingOrders}</div>
            <div style={{ color: '#888' }}>Pending</div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', color: '#8b5cf6', fontWeight: 'bold' }}>{shippedOrders}</div>
            <div style={{ color: '#888' }}>Shipped</div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', color: '#22c55e', fontWeight: 'bold' }}>{deliveredOrders}</div>
            <div style={{ color: '#888' }}>Delivered</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {orders.map(order => (
            <div key={order.id} className="card" style={{ borderLeft: '4px solid #667eea' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div>
                  <div style={{ color: '#888', fontSize: '14px' }}>#{order.id}</div>
                  <div style={{ color: '#888', fontSize: '14px' }}>{new Date(order.date).toLocaleDateString()}</div>
                </div>
                <span style={{
                  padding: '6px 16px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600',
                  background: order.status === 'delivered' ? '#22c55e' : 
                           order.status === 'shipped' ? '#8b5cf6' : 
                           order.status === 'pending' ? '#f59e0b' : '#3b82f6',
                  color: 'white'
                }}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
              
              <div style={{ 
                background: '#2a2a2a', 
                borderRadius: '8px', 
                padding: '16px', 
                marginBottom: '16px' 
              }}>
                <div style={{ color: 'white', marginBottom: '12px' }}>📍 Live Tracking</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
                  {['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'].map((step, index) => (
                    <div key={step} style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      alignItems: 'center', 
                      position: 'relative',
                      zIndex: 1 
                    }}>
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: index < order.tracking.currentStep - 1 ? '#22c55e' : 
                                 index === order.tracking.currentStep - 1 ? '#667eea' : '#444',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '14px',
                        marginBottom: '8px'
                      }}>
                        {index + 1}
                      </div>
                      <div style={{ color: '#888', fontSize: '11px', textAlign: 'center' }}>{step}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                paddingTop: '16px',
                borderTop: '1px solid #333'
              }}>
                <div style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>
                  {order.currency} {order.total.toLocaleString()}
                </div>
                <button className="btn btn-secondary">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

export default Orders
