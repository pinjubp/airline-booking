<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\AffiliateLink;

class AffiliateLinkController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = AffiliateLink::query();

        // ✅ Apply search filter if provided
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('partner_name', 'like', "%{$search}%")
                ->orWhere('route', 'like', "%{$search}%")
                ->orWhere('url', 'like', "%{$search}%");
            });
        }

        // ✅ Use the query with filters applied
        $links = $query->orderBy('created_at', 'desc')->paginate(5);

        // ✅ Pass filters back so React can keep the input filled
        return Inertia::render('Admin/AffiliateLinks/Index', [
            'links'   => $links,
            'filters' => $request->only('search'),
        ]);
    }


    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/AffiliateLinks/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        dd($request->toArray());
         // ✅ Validate input
        $validated = $request->validate([
            'partner_name' => 'required|string|max:255',
            'route'        => 'required|string|max:255',
            'url'          => 'required|url|max:500',
        ]);

        // ✅ Create new affiliate link
        AffiliateLink::create($validated);

        // ✅ Redirect back to index with flash message
        return redirect()
            ->route('admin.affiliate-links.index')
            ->with('success', 'Affiliate link created successfully!');

    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(AffiliateLink $affiliateLink)
    {
       return Inertia::render('Admin/AffiliateLinks/Edit', [
            'affiliateLink' => $affiliateLink
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, AffiliateLink $affiliateLink)
        {
            // ✅ Validate input
            $validated = $request->validate([
                'partner_name' => 'required|string|max:255',
                'route'        => 'required|string|max:255',
                'url'          => 'required|url|max:500',
            ]);

            // ✅ Update the existing affiliate link
            $affiliateLink->update($validated);

            // ✅ Redirect back to index with flash message
            return redirect()
                ->route('admin.affiliate-links.index')
                ->with('success', 'Affiliate link updated successfully!');
        }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(AffiliateLink $affiliateLink)
    {
        $affiliateLink->delete();
        return back()->with('success', 'Affiliate link deleted successfully!');
    }//end method

    /**
     * Increment clicks and Redirect user to the affiliate partner URL
     */

    public function trackClick(AffiliateLink $affiliateLink)
    {
        // Increment clicks
        $affiliateLink->increment('clicks');

        // Redirect user to the affiliate partner URL
        return redirect()->away($affiliateLink->url);
    }
}
