<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
            {{ __('Tableau de Bord Robotique') }}
        </h2>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
            
            <!-- Welcome Banner -->
            <div class="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                <div class="p-6 text-gray-900 dark:text-gray-100 flex justify-between items-center">
                    <div>
                        <h3 class="text-2xl font-bold">Bienvenue, {{ Auth::user()->name }} !</h3>
                        <p class="text-gray-500 mt-1">Gérez vos positions enregistrées et accédez au simulateur 3D.</p>
                    </div>
                    <div>
                        <a href="{{ route('simulation') }}" class="inline-flex items-center px-6 py-3 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700 active:bg-blue-900 focus:outline-none focus:border-blue-900 focus:ring ring-blue-300 disabled:opacity-25 transition ease-in-out duration-150">
                            <i class="fas fa-play mr-2"></i> Lancer la Simulation 3D
                        </a>
                    </div>
                </div>
            </div>

            <!-- Saved Positions -->
            <div class="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                <div class="p-6 text-gray-900 dark:text-gray-100">
                    <h3 class="text-xl font-bold mb-4 border-b pb-2"><i class="fas fa-list"></i> Positions Sauvegardées</h3>
                    
                    @if(auth()->user()->robotPositions && auth()->user()->robotPositions->count() > 0)
                        <div class="overflow-x-auto">
                            <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead class="bg-gray-50 dark:bg-gray-700">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Nom</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Axe 1</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Axe 2</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Axe 3</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Axe 4</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                                        <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Action</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                    @foreach(auth()->user()->robotPositions as $pos)
                                    <tr>
                                        <td class="px-6 py-4 whitespace-nowrap font-semibold">{{ $pos->name }}</td>
                                        <td class="px-6 py-4 whitespace-nowrap">{{ round($pos->link_1, 2) }}°</td>
                                        <td class="px-6 py-4 whitespace-nowrap">{{ round($pos->link_2, 2) }}°</td>
                                        <td class="px-6 py-4 whitespace-nowrap">{{ round($pos->link_3, 2) }}°</td>
                                        <td class="px-6 py-4 whitespace-nowrap">{{ round($pos->link_4, 2) }}°</td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ $pos->created_at->format('d/m/Y H:i') }}</td>
                                        <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button onclick="deletePosition({{ $pos->id }})" class="text-red-600 hover:text-red-900"><i class="fas fa-trash"></i> Supprimer</button>
                                        </td>
                                    </tr>
                                    @endforeach
                                </tbody>
                            </table>
                        </div>
                    @else
                        <div class="text-center py-8 text-gray-500">
                            <p>Aucune position sauvegardée pour le moment.</p>
                            <p class="text-sm mt-2">Lancez la simulation et utilisez le bouton "Sauvegarder" pour enregistrer vos configurations.</p>
                        </div>
                    @endif
                </div>
            </div>

        </div>
    </div>

    <!-- CSRF Token -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <script>
        async function deletePosition(id) {
            if(!confirm("Voulez-vous vraiment supprimer cette position ?")) return;

            const token = document.querySelector('meta[name="csrf-token"]').content;
            
            try {
                const response = await fetch(`/api/positions/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'X-CSRF-TOKEN': token,
                        'Accept': 'application/json'
                    }
                });

                if(response.ok) {
                    window.location.reload();
                } else {
                    alert("Erreur lors de la suppression.");
                }
            } catch(e) {
                console.error(e);
                alert("Erreur réseau.");
            }
        }
    </script>
</x-app-layout>
