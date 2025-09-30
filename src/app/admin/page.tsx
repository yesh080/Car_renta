'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from '@/hooks/use-toast'
import { 
  CalendarDays, 
  User, 
  Phone, 
  Mail, 
  Car, 
  CheckCircle, 
  XCircle, 
  Clock,
  RefreshCw,
  Plus,
  Edit,
  Trash2,
  Image
} from 'lucide-react'

interface BookingType {
  id: string
  name: string
  email: string
  phone: string
  carId: string
  startDate: string
  endDate: string
  status: string
  message?: string
  createdAt: string
  updatedAt: string
  car: {
    id: string
    name: string
    brand: string
    model: string
    year: number
    price: number
  }
}

interface CarType {
  id: string
  name: string
  model: string
  brand: string
  year: number
  price: number
  image?: string
  available: boolean
  description?: string
  createdAt: string
  updatedAt: string
}

export default function AdminPage() {
  const [bookings, setBookings] = useState<BookingType[]>([])
  const [cars, setCars] = useState<CarType[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  
  // Car form state
  const [carForm, setCarForm] = useState({
    name: '',
    model: '',
    brand: '',
    year: new Date().getFullYear().toString(),
    price: '',
    image: '',
    description: '',
    available: true
  })
  const [addingCar, setAddingCar] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [bookingsResponse, carsResponse] = await Promise.all([
        fetch('/api/bookings'),
        fetch('/api/cars')
      ])
      
      const bookingsData = await bookingsResponse.json()
      const carsData = await carsResponse.json()
      
      setBookings(bookingsData)
      setCars(carsData)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetchData()
    setRefreshing(false)
  }

  const handleAddCar = async (e: React.FormEvent) => {
    e.preventDefault()
    setAddingCar(true)

    try {
      const response = await fetch('/api/cars', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(carForm),
      })

      if (response.ok) {
        toast({
          title: "Car Added Successfully!",
          description: "The car has been added to the fleet.",
        })
        // Reset form
        setCarForm({
          name: '',
          model: '',
          brand: '',
          year: new Date().getFullYear().toString(),
          price: '',
          image: '',
          description: '',
          available: true
        })
        // Refresh data
        await fetchData()
      } else {
        const error = await response.json()
        toast({
          title: "Failed to Add Car",
          description: error.error || "Failed to add car. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setAddingCar(false)
    }
  }

  const handleSeedCars = async () => {
    try {
      const response = await fetch('/api/seed', {
        method: 'POST',
      })

      if (response.ok) {
        const result = await response.json()
        toast({
          title: "Database Seeded!",
          description: `${result.count} sample cars have been added to the database.`,
        })
        await fetchData()
      } else {
        toast({
          title: "Seeding Failed",
          description: "Failed to seed database. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-green-500">Confirmed</Badge>
      case 'cancelled':
        return <Badge variant="destructive">Cancelled</Badge>
      default:
        return <Badge className="bg-yellow-500">Pending</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const calculateDays = (startDate: string, endDate: string) => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  }

  const calculateTotal = (booking: BookingType) => {
    const days = calculateDays(booking.startDate, booking.endDate)
    return days * booking.car.price
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Admin Dashboard
              </h1>
              <p className="text-xl text-gray-300">
                Manage all bookings and monitor rental activity
              </p>
            </div>
            <Button 
              onClick={handleRefresh} 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-gray-900"
              disabled={refreshing}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{bookings.length}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending</CardTitle>
                <Clock className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">
                  {bookings.filter(b => b.status === 'pending').length}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {bookings.filter(b => b.status === 'confirmed').length}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Cancelled</CardTitle>
                <XCircle className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {bookings.filter(b => b.status === 'cancelled').length}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Cars</CardTitle>
                <Car className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{cars.length}</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="bookings" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="bookings">Bookings</TabsTrigger>
              <TabsTrigger value="cars">Cars</TabsTrigger>
              <TabsTrigger value="add-car">Add Car</TabsTrigger>
            </TabsList>
            
            {/* Bookings Tab */}
            <TabsContent value="bookings">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CalendarDays className="h-5 w-5 mr-2 text-blue-600" />
                    All Bookings
                  </CardTitle>
                  <CardDescription>
                    View and manage all customer bookings
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {bookings.length === 0 ? (
                    <div className="text-center py-16">
                      <CalendarDays className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">No bookings found</h3>
                      <p className="text-gray-600">There are no bookings in the system yet.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Booking ID</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Car</TableHead>
                            <TableHead>Dates</TableHead>
                            <TableHead>Days</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Created</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {bookings.map((booking) => (
                            <TableRow key={booking.id}>
                              <TableCell className="font-mono text-sm">
                                {booking.id.slice(0, 8)}...
                              </TableCell>
                              <TableCell>
                                <div className="space-y-1">
                                  <div className="flex items-center space-x-2">
                                    <User className="h-4 w-4 text-gray-500" />
                                    <span className="font-medium">{booking.name}</span>
                                  </div>
                                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                                    <Mail className="h-3 w-3" />
                                    <span>{booking.email}</span>
                                  </div>
                                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                                    <Phone className="h-3 w-3" />
                                    <span>{booking.phone}</span>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center space-x-2">
                                  <Car className="h-4 w-4 text-gray-500" />
                                  <div>
                                    <div className="font-medium">{booking.car.name}</div>
                                    <div className="text-sm text-gray-600">
                                      {booking.car.brand} {booking.car.model}
                                    </div>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="space-y-1">
                                  <div className="text-sm">
                                    <span className="font-medium">From:</span> {formatDate(booking.startDate)}
                                  </div>
                                  <div className="text-sm">
                                    <span className="font-medium">To:</span> {formatDate(booking.endDate)}
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <span className="font-medium">{calculateDays(booking.startDate, booking.endDate)}</span>
                              </TableCell>
                              <TableCell>
                                <span className="font-bold text-green-600">
                                  ${calculateTotal(booking)}
                                </span>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center space-x-2">
                                  {getStatusIcon(booking.status)}
                                  {getStatusBadge(booking.status)}
                                </div>
                              </TableCell>
                              <TableCell>
                                <span className="text-sm text-gray-600">
                                  {formatDate(booking.createdAt)}
                                </span>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Cars Tab */}
            <TabsContent value="cars">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center">
                        <Car className="h-5 w-5 mr-2 text-blue-600" />
                        Car Fleet
                      </CardTitle>
                      <CardDescription>
                        Manage all available rental cars
                      </CardDescription>
                    </div>
                    <Button onClick={handleSeedCars} variant="outline">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Sample Cars
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {cars.length === 0 ? (
                    <div className="text-center py-16">
                      <Car className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">No cars found</h3>
                      <p className="text-gray-600 mb-4">There are no cars in the fleet yet.</p>
                      <Button onClick={handleSeedCars}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Sample Cars
                      </Button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Car</TableHead>
                            <TableHead>Details</TableHead>
                            <TableHead>Price/Day</TableHead>
                            <TableHead>Availability</TableHead>
                            <TableHead>Added</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {cars.map((car) => (
                            <TableRow key={car.id}>
                              <TableCell>
                                <div className="flex items-center space-x-3">
                                  <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                                    <Image className="h-6 w-6 text-gray-400" />
                                  </div>
                                  <div>
                                    <div className="font-medium">{car.name}</div>
                                    <div className="text-sm text-gray-600">{car.brand} {car.model}</div>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="text-sm">
                                  <div>Year: {car.year}</div>
                                  {car.description && (
                                    <div className="text-gray-600 mt-1 max-w-xs truncate">
                                      {car.description}
                                    </div>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell>
                                <span className="font-bold text-green-600">${car.price}</span>
                              </TableCell>
                              <TableCell>
                                <Badge className={car.available ? "bg-green-500" : "bg-red-500"}>
                                  {car.available ? "Available" : "Unavailable"}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <span className="text-sm text-gray-600">
                                  {formatDate(car.createdAt)}
                                </span>
                              </TableCell>
                              <TableCell>
                                <div className="flex space-x-2">
                                  <Button size="sm" variant="outline">
                                    <Edit className="h-3 w-3" />
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Add Car Tab */}
            <TabsContent value="add-car">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Plus className="h-5 w-5 mr-2 text-green-600" />
                    Add New Car
                  </CardTitle>
                  <CardDescription>
                    Add a new vehicle to your rental fleet
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddCar} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Car Name *</Label>
                        <Input
                          id="name"
                          value={carForm.name}
                          onChange={(e) => setCarForm({...carForm, name: e.target.value})}
                          placeholder="e.g., Toyota Camry"
                          required
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="model">Model *</Label>
                        <Input
                          id="model"
                          value={carForm.model}
                          onChange={(e) => setCarForm({...carForm, model: e.target.value})}
                          placeholder="e.g., Camry"
                          required
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="brand">Brand *</Label>
                        <Input
                          id="brand"
                          value={carForm.brand}
                          onChange={(e) => setCarForm({...carForm, brand: e.target.value})}
                          placeholder="e.g., Toyota"
                          required
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="year">Year *</Label>
                        <Input
                          id="year"
                          type="number"
                          value={carForm.year}
                          onChange={(e) => setCarForm({...carForm, year: e.target.value})}
                          placeholder="e.g., 2023"
                          min="2000"
                          max="2030"
                          required
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="price">Daily Price ($) *</Label>
                        <Input
                          id="price"
                          type="number"
                          step="0.01"
                          value={carForm.price}
                          onChange={(e) => setCarForm({...carForm, price: e.target.value})}
                          placeholder="e.g., 45.00"
                          required
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="image">Image URL</Label>
                        <Input
                          id="image"
                          value={carForm.image}
                          onChange={(e) => setCarForm({...carForm, image: e.target.value})}
                          placeholder="https://example.com/car-image.jpg"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={carForm.description}
                        onChange={(e) => setCarForm({...carForm, description: e.target.value})}
                        placeholder="Brief description of the car..."
                        rows={3}
                      />
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="available"
                        checked={carForm.available}
                        onChange={(e) => setCarForm({...carForm, available: e.target.checked})}
                        className="rounded border-gray-300"
                      />
                      <Label htmlFor="available">Available for rental</Label>
                    </div>
                    
                    <div className="pt-4">
                      <Button type="submit" size="lg" disabled={addingCar}>
                        {addingCar ? 'Adding Car...' : 'Add Car to Fleet'}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest bookings and their status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bookings.slice(0, 5).map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 bg-white rounded-lg border">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(booking.status)}
                        <span className="font-medium">{booking.name}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {booking.car.name} • {formatDate(booking.startDate)} - {formatDate(booking.endDate)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">${calculateTotal(booking)}</div>
                      <div className="text-sm text-gray-500">{formatDate(booking.createdAt)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}