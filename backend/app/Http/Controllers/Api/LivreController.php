<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Livre;
use Illuminate\Http\Request;

class LivreController extends Controller
{
    // Afficher tous les livres
    public function index()
    {
        return response()->json(Livre::all(), 200);
    }

    // Ajouter un nouveau livre
    public function store(Request $request)
    {
        $validated = $request->validate([
            'titre' => 'required|string|max:255',
            'auteur' => 'required|string|max:150',
            'prix' => 'required|numeric|min:0',
            'quantite' => 'required|integer|min:0',
        ]);

        $livre = Livre::create($validated);

        return response()->json($livre, 201);
    }

    // Afficher un livre par ID
    public function show(string $id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'message' => 'Livre introuvable'
            ], 404);
        }

        return response()->json($livre, 200);
    }

    // Modifier un livre (PUT et PATCH)
    public function update(Request $request, string $id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'message' => 'Livre introuvable'
            ], 404);
        }

        $validated = $request->validate([
            'titre' => 'sometimes|required|string|max:255',
            'auteur' => 'sometimes|required|string|max:150',
            'prix' => 'sometimes|required|numeric|min:0',
            'quantite' => 'sometimes|required|integer|min:0',
        ]);

        // PUT exige tous les champs
        if ($request->isMethod('put')) {
            $validated = $request->validate([
                'titre' => 'required|string|max:255',
                'auteur' => 'required|string|max:150',
                'prix' => 'required|numeric|min:0',
                'quantite' => 'required|integer|min:0',
            ]);
        }

        $livre->update($validated);

        return response()->json($livre, 200);
    }

    // Supprimer un livre
    public function destroy(string $id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'message' => 'Livre introuvable'
            ], 404);
        }

        $livre->delete();

        return response()->json([
            'message' => 'Livre supprimé avec succès'
        ], 200);
    }
}
