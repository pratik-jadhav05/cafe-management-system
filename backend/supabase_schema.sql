-- Run these SQL commands in your Supabase SQL Editor to set up the database schema

-- 1. Create Users Table
CREATE TABLE public.users (
    id SERIAL PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    email TEXT,
    "passwordHash" TEXT NOT NULL,
    role TEXT DEFAULT 'user'::text
);

-- 2. Create Menu Table
CREATE TABLE public.menu (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    price NUMERIC NOT NULL,
    category TEXT NOT NULL,
    image TEXT,
    description TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 3. Create Orders Table
CREATE TABLE public.orders (
    id SERIAL PRIMARY KEY,
    "userId" INTEGER REFERENCES public.users(id) ON DELETE CASCADE,
    items JSONB NOT NULL,
    total NUMERIC NOT NULL,
    status TEXT DEFAULT 'pending'::text,
    payment_method TEXT DEFAULT 'cash'::text,
    transaction_id TEXT,
    order_date TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 4. Create Activity Logs Table
CREATE TABLE public.activity_logs (
    id BIGSERIAL PRIMARY KEY,
    message TEXT NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 5. Create Notifications Table
CREATE TABLE public.notifications (
    id BIGSERIAL PRIMARY KEY,
    message TEXT NOT NULL,
    read BOOLEAN DEFAULT false,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);
