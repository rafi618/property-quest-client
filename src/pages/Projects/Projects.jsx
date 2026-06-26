// pages/Projects/Projects.jsx
import React, { useState } from 'react';
import { Link } from 'react-router';
import { 
  MapPin, 
  DollarSign, 
  Calendar, 
  CheckCircle, 
  Clock,
  Filter,
  Search,
  Grid3x3,
  List
} from 'lucide-react';

const Projects = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('Any price');
  const [citizenshipOnly, setCitizenshipOnly] = useState(false);

  const projects = [
    {
      id: 1,
      title: "Bosphorus Residences",
      location: "Beşiktaş, Istanbul",
      description: "Waterfront residences with panoramic Bosphorus views, minutes from Beşiktaş...",
      price: "$485K",
      completion: "Dec 2026",
      status: "Under construction",
      citizenshipEligible: true,
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop",
      features: ["Waterfront", "Panoramic Views", "Luxury"]
    },
    {
      id: 2,
      title: "Marina Quarter",
      location: "Ataköy, Istanbul",
      description: "Move-in-ready marina apartments with a private yacht berth option and sea views.",
      price: "$410K",
      completion: "Dec 2026",
      status: "Under construction",
      citizenshipEligible: true,
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop",
      features: ["Marina", "Sea Views", "Ready to Move"]
    },
    {
      id: 3,
      title: "Garden Terraces",
      location: "Başakşehir, Istanbul",
      description: "Family-focused low-rise homes set in landscaped parkland with strong rental...",
      price: "$295K",
      completion: "Jun 2027",
      status: "Off-plan",
      citizenshipEligible: true,
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&h=400&fit=crop",
      features: ["Family-friendly", "Parkland", "Rental Yield"]
    },
    {
      id: 4,
      title: "Skyline Towers",
      location: "Levent, Istanbul",
      description: "Iconic twin towers in the financial district with premium amenities and city views.",
      price: "$620K",
      completion: "2027",
      status: "Under construction",
      citizenshipEligible: true,
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop",
      features: ["Financial District", "Premium Amenities", "City Views"]
    },
    {
      id: 5,
      title: "Coastal Villas",
      location: "Sarıyer, Istanbul",
      description: "Exclusive seaside villas with private gardens and direct access to the waterfront.",
      price: "$750K",
      completion: "Ready",
      status: "Ready",
      citizenshipEligible: true,
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop",
      features: ["Seaside", "Private Gardens", "Exclusive"]
    },
    {
      id: 6,
      title: "Old City Lofts",
      location: "Fatih, Istanbul",
      description: "Heritage lofts in the historic peninsula with modern interiors and cultural charm.",
      price: "$380K",
      completion: "2026",
      status: "Off-plan",
      citizenshipEligible: true,
      image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=600&h=400&fit=crop",
      features: ["Historic", "Cultural", "Modern Interiors"]
    }
  ];

  // Get unique districts for filter
  const districts = ['All', ...new Set(projects.map(p => p.location.split(',')[0]))];
  const statuses = ['All', ...new Set(projects.map(p => p.status))];
  const priceRanges = ['Any price', '$200K - $400K', '$400K - $600K', '$600K+'];

  // Filter projects
  const filteredProjects = projects.filter(project => {
    const matchDistrict = selectedDistrict === 'All' || project.location.includes(selectedDistrict);
    const matchStatus = selectedStatus === 'All' || project.status === selectedStatus;
    const matchCitizenship = !citizenshipOnly || project.citizenshipEligible;
    
    // Price filtering (simplified)
    let matchPrice = true;
    if (selectedPrice === '$200K - $400K') {
      const price = parseInt(project.price.replace(/[$,K]/g, ''));
      matchPrice = price >= 200 && price <= 400;
    } else if (selectedPrice === '$400K - $600K') {
      const price = parseInt(project.price.replace(/[$,K]/g, ''));
      matchPrice = price >= 400 && price <= 600;
    } else if (selectedPrice === '$600K+') {
      const price = parseInt(project.price.replace(/[$,K]/g, ''));
      matchPrice = price >= 600;
    }
    
    return matchDistrict && matchStatus && matchPrice && matchCitizenship;
  });

  const getStatusColor = (status) => {
    if (status === 'Ready') return 'bg-accent text-primary';
    if (status === 'Under construction') return 'bg-secondary text-white';
    return 'bg-primary text-white';
  };

  return (
    <section className="min-h-screen bg-base-200 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-serif text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            Projects in Istanbul
          </h1>
          <p className="mt-4 max-w-3xl text-base text-neutral-600">
            Every listing is curated and citizenship-checked by PQT. The details shown here are exactly what our clients see in their private portal — no hidden surprises.
          </p>
        </div>

        {/* Filter Section */}
        <div className="mb-8 rounded-2xl border border-base-200 bg-base-100 p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-accent" />
              <span className="text-sm font-bold text-primary">Filter</span>
            </div>

            {/* District Filter */}
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs font-medium text-neutral-500">District</label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="mt-1 w-full rounded-lg border border-base-300 bg-base-100 px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              >
                {districts.map(district => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs font-medium text-neutral-500">Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="mt-1 w-full rounded-lg border border-base-300 bg-base-100 px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs font-medium text-neutral-500">Price</label>
              <select
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className="mt-1 w-full rounded-lg border border-base-300 bg-base-100 px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              >
                {priceRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>

            {/* Citizenship Eligible Toggle */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="citizenshipOnly"
                checked={citizenshipOnly}
                onChange={(e) => setCitizenshipOnly(e.target.checked)}
                className="h-4 w-4 rounded border-primary text-accent focus:ring-accent"
              />
              <label htmlFor="citizenshipOnly" className="text-sm text-primary whitespace-nowrap">
                Citizenship eligible only
              </label>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-1 ml-auto">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-accent text-primary' : 'text-neutral-400 hover:text-primary'}`}
              >
                <Grid3x3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-accent text-primary' : 'text-neutral-400 hover:text-primary'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-neutral-500">
            Showing {filteredProjects.length} of {projects.length} projects
          </div>
        </div>

        {/* Projects Grid */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group overflow-hidden rounded-2xl border border-base-200 bg-base-100 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Status Badge */}
                  <div className={`absolute top-3 right-3 rounded-full ${getStatusColor(project.status)} px-3 py-1 text-xs font-bold`}>
                    {project.status}
                  </div>
                  {project.citizenshipEligible && (
                    <div className="absolute bottom-3 left-3 rounded-full bg-accent/90 px-3 py-1 text-xs font-bold text-primary backdrop-blur-sm">
                      Citizenship Eligible
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold text-primary group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="mt-1 flex items-center gap-1 text-sm text-neutral-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {project.location}
                  </p>

                  <p className="mt-3 text-sm text-neutral-600 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-base-200 pt-4">
                    <div>
                      <p className="text-xs text-neutral-500">From</p>
                      <p className="font-serif text-xl font-bold text-accent">{project.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-neutral-500">Until</p>
                      <p className="flex items-center gap-1 text-sm text-primary">
                        <Calendar className="h-3.5 w-3.5" />
                        {project.completion}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/projects/${project.id}`}
                    className="mt-4 block w-full rounded-lg border border-accent/30 bg-transparent px-4 py-2.5 text-center text-sm font-bold text-accent transition-all hover:bg-accent hover:text-primary"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // List View
          <div className="space-y-4">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col gap-4 rounded-2xl border border-base-200 bg-base-100 p-6 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 md:flex-row md:items-center"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-lg font-bold text-primary group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                    <span className={`rounded-full ${getStatusColor(project.status)} px-3 py-0.5 text-xs font-bold`}>
                      {project.status}
                    </span>
                    {project.citizenshipEligible && (
                      <span className="rounded-full bg-accent/20 px-3 py-0.5 text-xs font-bold text-accent">
                        Citizenship Eligible
                      </span>
                    )}
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-sm text-neutral-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {project.location}
                  </p>
                  <p className="mt-2 text-sm text-neutral-600 line-clamp-2">
                    {project.description}
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-xs text-neutral-500">From</p>
                    <p className="font-serif text-xl font-bold text-accent">{project.price}</p>
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500">Until</p>
                    <p className="flex items-center gap-1 text-sm text-primary">
                      <Calendar className="h-3.5 w-3.5" />
                      {project.completion}
                    </p>
                  </div>
                  <Link
                    to={`/projects/${project.id}`}
                    className="rounded-lg border border-accent/30 px-6 py-2.5 text-sm font-bold text-accent transition-all hover:bg-accent hover:text-primary whitespace-nowrap"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-base-200 bg-base-100 p-12 text-center">
            <p className="text-neutral-500">No projects match your filters.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;