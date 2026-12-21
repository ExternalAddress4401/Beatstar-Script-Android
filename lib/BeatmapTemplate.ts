//@ts-nocheck

import SongTemplate from "./SongTemplate.js";
import BeatmapVariant from "./BeatmapVariant.js";
import SongTag from "./SongTag.js";

enum BeatmapAvailability {
  NOT_AVAILABLE = 0,
  IN_CAMPAIGN = 1,
  OUTSIDE_CAMPAIGN = 2,
  TUTORIAL = 3,
  CALIBRATION = 4,
}

export default class BeatmapTemplate {
  id: number;
  availability: BeatmapAvailability;
  Song_id: number;
  _Song: SongTemplate;
  idLabel: string;
  BeatmapVariantReference_id: number;
  _BeatmapVariantReference: BeatmapVariant;
  path: string;
  genre: string;

  constructor(id: number, path: string, genre?: string) {
    this.id = id;
    this.Song_id = id;
    this.availability = BeatmapAvailability.OUTSIDE_CAMPAIGN;
    this.path = path;
    this.genre = genre;
  }
  build() {
    const RakshaModel = Il2Cpp.domain.assembly("RakshaModel").image;
    const assembly = Il2Cpp.domain.assembly("Assembly-CSharp").image;

    const root = assembly.class("Config").field("Root").value as Il2Cpp.Object;

    let template = RakshaModel.class(
      "com.spaceape.config.BeatmapTemplate",
    ).alloc();
    template.method(".ctor").invoke(root);
    template.field("id").value = this.id;
    template.field("availability").value = RakshaModel.class(
      "com.spaceape.config.BeatmapAvailability",
    ).field("OutsideCampaign").value;
    template.field("Song_id").value = this.Song_id;
    template.field("_Song").value = this._Song.build();
    template.field("idLabel").value = Il2Cpp.string(this.idLabel);
    template.field("BeatmapVariantReference_id").value =
      this.BeatmapVariantReference_id;
    template.field("_BeatmapVariantReference").value =
      this._BeatmapVariantReference.build();
    return template;
  }
  test() {
    this._Song = new SongTemplate(this.id, this.path, this.genre);
    this._Song.test();
    if (this.genre) {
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
      this._Song.GenreTags_id = [table[this.genre]];
      this._Song._GenreTags = [new SongTag(this.genre)];
    }
    this.idLabel = this.path;
    this.BeatmapVariantReference_id = 508;
    this._BeatmapVariantReference = new BeatmapVariant(
      this.id,
      this.path,
      this._Song,
    );
    this._BeatmapVariantReference.test();
  }
  changeDetails(
    name: string,
    artist: string,
    bpm: number,
    sections = 5,
    maxScore: number,
    numberOfLanes = 3,
    type: string,
  ) {
    this._Song.changeDetails(name, artist, bpm);
    this._BeatmapVariantReference.changeDetails(
      name,
      artist,
      bpm,
      sections,
      maxScore,
      numberOfLanes,
      type,
    );
  }
  getDifficultyId() {
    return this._BeatmapVariantReference.Difficulty_id;
  }
}
