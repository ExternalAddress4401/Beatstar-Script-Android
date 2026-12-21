export default class SongTag {
  id: number;
  idLabel: string;

  constructor(idLabel?: string) {
    const table = {
      alternative: 7,
      classical: 26,
      country: 17,
      dance: 14,
      "hip-hop": 6,
      pop: 9,
      "r&b": 11,
      rock: 12,
    };
    this.id = table[idLabel] ?? 12;
    this.idLabel = Il2Cpp.string(idLabel ?? "rock");
  }

  build() {
    const RakshaModel = Il2Cpp.domain.assembly("RakshaModel").image;
    const root = Il2Cpp.domain
      .assembly("Assembly-CSharp")
      .image.class("Config")
      .field("Root").value as Il2Cpp.Object;

    let songTag = RakshaModel.class("com.spaceape.config.SongTag").alloc();
    songTag.method(".ctor").invoke(root);

    songTag.field("id").value = this.id;
    songTag.field("idLabel").value = this.idLabel;
    return songTag;
  }
}
