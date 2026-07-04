import React, { useState, useMemo, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  SectionList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  RefreshControl,
  Modal,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// ======================================================
// DATA STATIS (HARDCODE)
// ======================================================

const dataMatkul = [
  {
    id: 'mk1',
    nama: 'Pemrograman Mobile',
    kode: 'IF-401',
    sks: 3,
    dosen: 'Dr. Ahmad Fauzi',
    deskripsi: 'Membahas pengembangan aplikasi mobile lintas platform pakai React Native, mulai dari komponen dasar sampai state management dan networking.',
  },
  {
    id: 'mk2',
    nama: 'Basis Data Lanjut',
    kode: 'IF-312',
    sks: 3,
    dosen: 'Dr. Sari Dewi',
    deskripsi: 'Fokus ke normalisasi, query kompleks, indexing, dan optimasi performa database skala menengah sampai besar.',
  },
  {
    id: 'mk3',
    nama: 'Kecerdasan Buatan',
    kode: 'IF-405',
    sks: 3,
    dosen: 'Dr. Rizal Hakim',
    deskripsi: 'Pengantar machine learning, mulai dari supervised sampai unsupervised, plus studi kasus penerapan di dunia nyata.',
  },
  {
    id: 'mk4',
    nama: 'Jaringan Komputer',
    kode: 'IF-308',
    sks: 2,
    dosen: 'Dr. Putri Indah',
    deskripsi: 'Model OSI, TCP/IP, subnetting, dan konfigurasi perangkat jaringan dasar sampai menengah.',
  },
  {
    id: 'mk5',
    nama: 'Rekayasa Perangkat Lunak',
    kode: 'IF-402',
    sks: 3,
    dosen: 'Dr. Hendra Putra',
    deskripsi: 'Metodologi pengembangan software, requirement engineering, sampai manajemen proyek tim kecil.',
  },
];

const dataPertemuan = [
  { id: 'p1', matkul: 'Pemrograman Mobile', pertemuanKe: 1, topik: 'Pengenalan React Native', tanggal: '4 Sep 2025', selesai: true, catatan: 'Install Expo CLI, kenalan sama JSX dan komponen pertama.' },
  { id: 'p2', matkul: 'Basis Data Lanjut', pertemuanKe: 1, topik: 'Review SQL Dasar', tanggal: '5 Sep 2025', selesai: true, catatan: 'Recap SELECT, JOIN, dan WHERE clause sebelum masuk materi lanjutan.' },
  { id: 'p3', matkul: 'Kecerdasan Buatan', pertemuanKe: 1, topik: 'Intro AI & Machine Learning', tanggal: '6 Sep 2025', selesai: true, catatan: 'Bedah perbedaan AI, ML, dan deep learning secara konsep.' },
  { id: 'p4', matkul: 'Pemrograman Mobile', pertemuanKe: 2, topik: 'Komponen & Props', tanggal: '11 Sep 2025', selesai: true, catatan: 'Latihan bikin komponen reusable dan passing props antar level.' },
  { id: 'p5', matkul: 'Jaringan Komputer', pertemuanKe: 1, topik: 'Dasar Jaringan', tanggal: '12 Sep 2025', selesai: true, catatan: 'Pengenalan topologi jaringan dan perangkat keras dasar.' },
  { id: 'p6', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 1, topik: 'SDLC & Metodologi', tanggal: '13 Sep 2025', selesai: true, catatan: 'Bandingkan Waterfall vs Agile lewat studi kasus singkat.' },
  { id: 'p7', matkul: 'Basis Data Lanjut', pertemuanKe: 2, topik: 'Normalisasi Database', tanggal: '19 Sep 2025', selesai: false, catatan: 'Latihan normalisasi sampai 3NF pakai studi kasus toko online.' },
  { id: 'p8', matkul: 'Kecerdasan Buatan', pertemuanKe: 2, topik: 'Supervised Learning', tanggal: '20 Sep 2025', selesai: false, catatan: 'Praktik regresi linear dan klasifikasi sederhana di notebook.' },
  { id: 'p9', matkul: 'Pemrograman Mobile', pertemuanKe: 3, topik: 'State & Lifecycle', tanggal: '25 Sep 2025', selesai: false, catatan: 'Eksplorasi useState dan useEffect lewat mini project counter.' },
  { id: 'p10', matkul: 'Jaringan Komputer', pertemuanKe: 2, topik: 'Model OSI', tanggal: '26 Sep 2025', selesai: false, catatan: 'Hafalin 7 layer OSI plus contoh protokol di tiap lapisan.' },
  { id: 'p11', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 2, topik: 'Requirement Engineering', tanggal: '27 Sep 2025', selesai: false, catatan: 'Latihan bikin user story dan use case diagram sederhana.' },
  { id: 'p12', matkul: 'Basis Data Lanjut', pertemuanKe: 3, topik: 'Query Lanjutan', tanggal: '3 Okt 2025', selesai: false, catatan: 'Subquery, window function, dan CTE buat kasus laporan penjualan.' },
];

const dataJadwalMingguan = [
  {
    title: 'Senin',
    data: [
      { id: 's1', matkul: 'Pemrograman Mobile', ruang: 'Ruang A201', jam: '08.00 - 10.30' },
      { id: 's2', matkul: 'Kecerdasan Buatan', ruang: 'Ruang B102', jam: '13.00 - 15.30' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 's3', matkul: 'Basis Data Lanjut', ruang: 'Ruang C301', jam: '09.00 - 11.30' },
      { id: 's4', matkul: 'Jaringan Komputer', ruang: 'Lab Jaringan', jam: '13.00 - 14.40' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: 's5', matkul: 'Rekayasa Perangkat Lunak', ruang: 'Ruang A301', jam: '10.00 - 12.30' },
    ],
  },
];

// warna khas tiap matkul, dipakai di beberapa halaman biar konsisten
const warnaMatkul = {
  'Pemrograman Mobile': '#5B6EE1',
  'Basis Data Lanjut': '#E17055',
  'Kecerdasan Buatan': '#00B894',
  'Jaringan Komputer': '#E0A800',
  'Rekayasa Perangkat Lunak': '#A29BFE',
};

// helper: hitung durasi dari string "HH.MM - HH.MM" jadi menit
function hitungMenit(jamStr) {
  const [awal, akhir] = jamStr.split(' - ');
  const toMenit = (s) => {
    const [h, m] = s.split('.').map(Number);
    return h * 60 + m;
  };
  return toMenit(akhir) - toMenit(awal);
}

function formatDurasi(menit) {
  const jam = Math.floor(menit / 60);
  const sisa = menit % 60;
  if (sisa === 0) return `${jam} jam`;
  return `${jam} jam ${sisa} menit`;
}

// ======================================================
// HALAMAN 1 — RINGKASAN MATKUL (memakai .map())
// ======================================================

function RingkasanMatkulScreen() {
  const [sortBy, setSortBy] = useState('default');
  const [expanded, setExpanded] = useState({});

  const totalSks = dataMatkul.reduce((acc, cur) => acc + cur.sks, 0);

  const kehadiranPerMatkul = useMemo(() => {
    const peta = {};
    dataMatkul.forEach((mk) => {
      const punyaMatkul = dataPertemuan.filter((p) => p.matkul === mk.nama);
      const selesai = punyaMatkul.filter((p) => p.selesai).length;
      peta[mk.nama] = { total: punyaMatkul.length, selesai };
    });
    return peta;
  }, []);

  const daftarTampil = useMemo(() => {
    const salinan = [...dataMatkul];
    if (sortBy === 'nama') return salinan.sort((a, b) => a.nama.localeCompare(b.nama));
    if (sortBy === 'sks') return salinan.sort((a, b) => b.sks - a.sks);
    return salinan;
  }, [sortBy]);

  const toggleExpand = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <View style={styles.screen}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Ringkasan Matkul</Text>
        <View style={styles.sksPill}>
          <Text style={styles.sksPillText}>{totalSks} SKS</Text>
        </View>
      </View>

      <View style={styles.chipRow}>
        {[
          { key: 'default', label: 'Default' },
          { key: 'nama', label: 'Nama A-Z' },
          { key: 'sks', label: 'SKS Terbesar' },
        ].map((opsi) => (
          <TouchableOpacity
            key={opsi.key}
            style={[styles.chip, sortBy === opsi.key && styles.chipAktif]}
            onPress={() => setSortBy(opsi.key)}
          >
            <Text style={[styles.chipText, sortBy === opsi.key && styles.chipTextAktif]}>
              {opsi.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>Mata Kuliah Semester Ini · {dataMatkul.length} matkul</Text>
        {daftarTampil.map((item) => {
          const isOpen = !!expanded[item.id];
          const kh = kehadiranPerMatkul[item.nama];
          const persenKh = kh.total > 0 ? Math.round((kh.selesai / kh.total) * 100) : 0;
          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.7}
              onPress={() => toggleExpand(item.id)}
              style={styles.itemBoxCol}
            >
              <View style={styles.rowBetween}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                  <View style={[styles.dot, { backgroundColor: warnaMatkul[item.nama] || '#999' }]} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.itemTitle}>{item.nama}</Text>
                    <Text style={styles.itemSubtitle}>
                      {item.kode} · {item.sks} SKS · {item.dosen}
                    </Text>
                  </View>
                </View>
                <View style={[styles.sksBadge, { borderColor: warnaMatkul[item.nama] || '#999' }]}>
                  <Text style={[styles.sksBadgeText, { color: warnaMatkul[item.nama] || '#999' }]}>
                    {item.sks}
                  </Text>
                </View>
                <Ionicons
                  name={isOpen ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color="#8A8A8E"
                  style={{ marginLeft: 6 }}
                />
              </View>

              <View style={styles.miniProgressRow}>
                <View style={styles.miniProgressTrack}>
                  <View
                    style={[
                      styles.miniProgressFill,
                      { width: `${persenKh}%`, backgroundColor: warnaMatkul[item.nama] || '#999' },
                    ]}
                  />
                </View>
                <Text style={styles.miniProgressLabel}>
                  {kh.selesai}/{kh.total} pertemuan
                </Text>
              </View>

              {isOpen && (
                <View style={styles.detailBox}>
                  <Text style={styles.detailText}>{item.deskripsi}</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ======================================================
// HALAMAN 2 — DAFTAR PERTEMUAN (memakai FlatList)
// ======================================================

function DaftarPertemuanScreen() {
  const [keyword, setKeyword] = useState('');
  const [filterMatkul, setFilterMatkul] = useState('Semua');
  const [refreshing, setRefreshing] = useState(false);
  const [sortMode, setSortMode] = useState('default');
  const [overrideStatus, setOverrideStatus] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);

  const getStatus = useCallback(
    (item) => (overrideStatus[item.id] !== undefined ? overrideStatus[item.id] : item.selesai),
    [overrideStatus]
  );

  const daftarMatkulUnik = useMemo(
    () => ['Semua', ...Array.from(new Set(dataPertemuan.map((p) => p.matkul)))],
    []
  );

  const hasilFilter = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    let hasil = dataPertemuan.filter((item) => {
      const cocokKeyword =
        !q || item.matkul.toLowerCase().includes(q) || item.topik.toLowerCase().includes(q);
      const cocokMatkul = filterMatkul === 'Semua' || item.matkul === filterMatkul;
      return cocokKeyword && cocokMatkul;
    });
    if (sortMode === 'terbaru') hasil = [...hasil].reverse();
    return hasil;
  }, [keyword, filterMatkul, sortMode]);

  const jumlahSelesai = useMemo(
    () => dataPertemuan.filter((p) => getStatus(p)).length,
    [getStatus]
  );
  const persenSelesai = Math.round((jumlahSelesai / dataPertemuan.length) * 100);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 700);
  }, []);

  const toggleStatus = (item) => {
    setOverrideStatus((prev) => ({ ...prev, [item.id]: !getStatus(item) }));
  };

  return (
    <View style={styles.screen}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
        <TouchableOpacity
          style={styles.sortBtn}
          onPress={() => setSortMode((m) => (m === 'default' ? 'terbaru' : 'default'))}
        >
          <Ionicons name="swap-vertical" size={13} color="#2C2C54" />
          <Text style={styles.sortBtnText}>{sortMode === 'default' ? 'Terlama' : 'Terbaru'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.progressWrap}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${persenSelesai}%` }]} />
        </View>
        <Text style={styles.progressLabel}>
          {jumlahSelesai} dari {dataPertemuan.length} pertemuan sudah berlangsung ({persenSelesai}%)
        </Text>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={16} color="#8A8A8E" />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari matkul atau topik..."
          placeholderTextColor="#B3B3B8"
          value={keyword}
          onChangeText={setKeyword}
        />
        {keyword.length > 0 && (
          <TouchableOpacity onPress={() => setKeyword('')}>
            <Ionicons name="close-circle" size={16} color="#B3B3B8" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.chipRowScroll}>
        {daftarMatkulUnik.map((nama) => (
          <TouchableOpacity
            key={nama}
            style={[styles.chip, filterMatkul === nama && styles.chipAktif]}
            onPress={() => setFilterMatkul(nama)}
          >
            <Text style={[styles.chipText, filterMatkul === nama && styles.chipTextAktif]} numberOfLines={1}>
              {nama}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        style={styles.card}
        data={hasilFilter}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderTitle}>
              Menampilkan {hasilFilter.length} dari {dataPertemuan.length} Pertemuan
            </Text>
            <Text style={styles.listHeaderSubtitle}>Semester Ganjil · ketuk item buat detail</Text>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyBox}>
            <Ionicons name="file-tray-outline" size={28} color="#C7C7CC" />
            <Text style={styles.emptyText}>Tidak ada pertemuan yang cocok, coba kata kunci lain.</Text>
          </View>
        )}
        renderItem={({ item }) => {
          const status = getStatus(item);
          return (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setSelectedItem(item)}
              style={styles.itemBoxRow}
            >
              <View style={[styles.dot, { backgroundColor: warnaMatkul[item.matkul] || '#999' }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>
                  {item.matkul} — Pertemuan {item.pertemuanKe}
                </Text>
                <Text style={styles.itemSubtitle}>
                  {item.topik} · {item.tanggal}
                </Text>
              </View>
              <View style={[styles.statusPill, status ? styles.statusSelesai : styles.statusAkanDatang]}>
                <Ionicons
                  name={status ? 'checkmark-circle' : 'time-outline'}
                  size={12}
                  color={status ? '#00875A' : '#8A6D00'}
                />
                <Text style={[styles.statusText, { color: status ? '#00875A' : '#8A6D00' }]}>
                  {status ? 'Selesai' : 'Akan datang'}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <Modal
        visible={!!selectedItem}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedItem(null)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setSelectedItem(null)}>
          <Pressable style={styles.modalCard} onPress={() => {}}>
            {selectedItem && (
              <>
                <View style={styles.modalHeaderRow}>
                  <View
                    style={[styles.dot, { backgroundColor: warnaMatkul[selectedItem.matkul] || '#999' }]}
                  />
                  <Text style={styles.modalTitle}>
                    {selectedItem.matkul} — Pertemuan {selectedItem.pertemuanKe}
                  </Text>
                  <TouchableOpacity onPress={() => setSelectedItem(null)}>
                    <Ionicons name="close" size={20} color="#8A8A8E" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.modalTopik}>{selectedItem.topik}</Text>
                <Text style={styles.modalTanggal}>{selectedItem.tanggal}</Text>
                <Text style={styles.modalCatatanLabel}>Catatan pertemuan</Text>
                <Text style={styles.modalCatatan}>{selectedItem.catatan}</Text>
                <TouchableOpacity
                  style={styles.modalToggleBtn}
                  onPress={() => toggleStatus(selectedItem)}
                >
                  <Ionicons
                    name={getStatus(selectedItem) ? 'refresh-outline' : 'checkmark-done-outline'}
                    size={15}
                    color="#fff"
                  />
                  <Text style={styles.modalToggleText}>
                    {getStatus(selectedItem) ? 'Tandai belum berlangsung' : 'Tandai sudah berlangsung'}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

// ======================================================
// HALAMAN 3 — JADWAL PER HARI (memakai SectionList)
// ======================================================

const namaHariIni = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][new Date().getDay()];

function JadwalMingguanScreen() {
  const [collapsed, setCollapsed] = useState({});

  const toggleHari = (hari) => {
    setCollapsed((prev) => ({ ...prev, [hari]: !prev[hari] }));
  };

  const sections = useMemo(
    () =>
      dataJadwalMingguan.map((hari) => ({
        ...hari,
        data: collapsed[hari.title] ? [] : hari.data,
      })),
    [collapsed]
  );

  const totalMenitPerHari = (hari) =>
    hari.data.reduce((acc, item) => acc + hitungMenit(item.jam), 0);

  const totalKelasMinggu = dataJadwalMingguan.reduce((acc, h) => acc + h.data.length, 0);
  const totalMenitMinggu = dataJadwalMingguan.reduce((acc, h) => acc + totalMenitPerHari(h), 0);
  const kelasTerbanyak = Math.max(...dataJadwalMingguan.map((h) => h.data.length));

  return (
    <View style={styles.screen}>
      <Text style={styles.headerTitle}>Jadwal Mingguan</Text>

      <View style={styles.summaryCard}>
        <View style={styles.summaryItem}>
          <Ionicons name="albums-outline" size={16} color="#2C2C54" />
          <Text style={styles.summaryText}>{totalKelasMinggu} kelas minggu ini</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Ionicons name="hourglass-outline" size={16} color="#2C2C54" />
          <Text style={styles.summaryText}>{formatDurasi(totalMenitMinggu)} total</Text>
        </View>
      </View>

      <SectionList
        style={styles.card}
        sections={sections}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={() => (
          <Text style={styles.listHeaderTitle}>Jadwal Kuliah Mingguan · ketuk hari buat lipat</Text>
        )}
        renderSectionHeader={({ section }) => {
          const dataAsli = dataJadwalMingguan.find((h) => h.title === section.title);
          const iniHariIni = section.title === namaHariIni;
          const isCollapsed = !!collapsed[section.title];
          const padat = dataAsli.data.length === kelasTerbanyak && kelasTerbanyak > 1;
          return (
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={() => toggleHari(section.title)}
              style={[styles.sectionHeaderBox, iniHariIni && styles.sectionHeaderBoxAktif]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Ionicons name={isCollapsed ? 'chevron-forward' : 'chevron-down'} size={14} color="#fff" />
                <Text style={styles.sectionHeaderText}>{section.title}</Text>
                {padat && (
                  <View style={styles.badgePadat}>
                    <Text style={styles.badgePadatText}>Padat</Text>
                  </View>
                )}
              </View>
              <View style={styles.sectionHeaderRight}>
                {iniHariIni && (
                  <View style={styles.badgeHariIni}>
                    <Text style={styles.badgeHariIniText}>Hari ini</Text>
                  </View>
                )}
                <Text style={styles.sectionHeaderCount}>
                  {dataAsli.data.length} kelas · {formatDurasi(totalMenitPerHari(dataAsli))}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
        renderItem={({ item }) => (
          <View style={styles.itemBoxRow}>
            <View style={[styles.dot, { backgroundColor: warnaMatkul[item.matkul] || '#999' }]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>{item.matkul}</Text>
              <Text style={styles.itemSubtitle}>
                {item.ruang} · {item.jam}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

// ======================================================
// NAVIGASI TAB SEDERHANA (biar tidak perlu install react-navigation di Snack)
// ======================================================

export default function App() {
  const [tab, setTab] = useState('matkul');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {tab === 'matkul' && <RingkasanMatkulScreen />}
      {tab === 'pertemuan' && <DaftarPertemuanScreen />}
      {tab === 'jadwal' && <JadwalMingguanScreen />}

      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabBtn} onPress={() => setTab('matkul')}>
          <Ionicons
            name={tab === 'matkul' ? 'book' : 'book-outline'}
            size={20}
            color={tab === 'matkul' ? '#2C2C54' : '#8A8A8E'}
          />
          <Text style={[styles.tabText, tab === 'matkul' && styles.tabTextActive]}>Matkul</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabBtn} onPress={() => setTab('pertemuan')}>
          <Ionicons
            name={tab === 'pertemuan' ? 'list' : 'list-outline'}
            size={20}
            color={tab === 'pertemuan' ? '#2C2C54' : '#8A8A8E'}
          />
          <Text style={[styles.tabText, tab === 'pertemuan' && styles.tabTextActive]}>Pertemuan</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabBtn} onPress={() => setTab('jadwal')}>
          <Ionicons
            name={tab === 'jadwal' ? 'calendar' : 'calendar-outline'}
            size={20}
            color={tab === 'jadwal' ? '#2C2C54' : '#8A8A8E'}
          />
          <Text style={[styles.tabText, tab === 'jadwal' && styles.tabTextActive]}>Jadwal</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ======================================================
// STYLES
// ======================================================

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EFEFF4' },
  screen: { flex: 1, paddingHorizontal: 14, paddingTop: 12 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1C1C1E' },
  sksPill: {
    backgroundColor: '#2C2C54',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  sksPillText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DDD',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 14,
  },
  sortBtnText: { fontSize: 11.5, color: '#2C2C54', fontWeight: '700' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    flex: 1,
  },
  sectionLabel: { fontSize: 13, fontWeight: '600', color: '#6B6B70', marginBottom: 8 },
  itemBox: {
    backgroundColor: '#F7F7FA',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  itemBoxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F7FA',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  itemBoxCol: {
    backgroundColor: '#F7F7FA',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center' },
  miniProgressRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  miniProgressTrack: {
    flex: 1,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#E2E2E8',
    overflow: 'hidden',
  },
  miniProgressFill: { height: 5, borderRadius: 3 },
  miniProgressLabel: { fontSize: 10.5, color: '#8A8A8E' },
  detailBox: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  detailText: { fontSize: 12.5, color: '#4A4A4E', lineHeight: 18 },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 10 },
  sksBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  sksBadgeText: { fontSize: 12, fontWeight: '700' },
  itemTitle: { fontSize: 15, fontWeight: '600', color: '#1C1C1E' },
  itemSubtitle: { fontSize: 12.5, color: '#6B6B70', marginTop: 3 },
  separator: { height: 6 },
  listHeader: { marginBottom: 10 },
  listHeaderTitle: { fontSize: 15, fontWeight: '700', color: '#1C1C1E' },
  listHeaderSubtitle: { fontSize: 12, color: '#8A8A8E', marginTop: 2 },
  emptyBox: { padding: 24, alignItems: 'center', gap: 6 },
  emptyText: { color: '#8A8A8E', fontSize: 13, textAlign: 'center', marginTop: 4 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 13, color: '#1C1C1E', padding: 0 },
  chipRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  chipRowScroll: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  chipAktif: { backgroundColor: '#2C2C54', borderColor: '#2C2C54' },
  chipText: { fontSize: 11.5, color: '#6B6B70', fontWeight: '600' },
  chipTextAktif: { color: '#fff' },
  progressWrap: { marginBottom: 10 },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E2E2E8',
    overflow: 'hidden',
  },
  progressFill: { height: 8, backgroundColor: '#00B894', borderRadius: 4 },
  progressLabel: { fontSize: 11.5, color: '#6B6B70', marginTop: 5 },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 6,
  },
  statusSelesai: { backgroundColor: '#E4F7EE' },
  statusAkanDatang: { backgroundColor: '#FFF6DE' },
  statusText: { fontSize: 10.5, fontWeight: '700' },
  sectionHeaderBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2C2C54',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginTop: 10,
    marginBottom: 6,
  },
  sectionHeaderBoxAktif: { backgroundColor: '#E0577B' },
  sectionHeaderText: { color: '#fff', fontWeight: '700', fontSize: 13, letterSpacing: 0.5 },
  sectionHeaderRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sectionHeaderCount: { color: '#E5E5EA', fontSize: 10.5 },
  badgeHariIni: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeHariIniText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  badgePadat: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 4,
  },
  badgePadatText: { color: '#fff', fontSize: 9.5, fontWeight: '700' },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  summaryItem: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 },
  summaryText: { fontSize: 12.5, color: '#1C1C1E', fontWeight: '600' },
  summaryDivider: { width: 1, height: 20, backgroundColor: '#E5E5EA', marginHorizontal: 8 },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
  },
  modalHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  modalTitle: { flex: 1, fontSize: 14.5, fontWeight: '700', color: '#1C1C1E' },
  modalTopik: { fontSize: 16, fontWeight: '700', color: '#1C1C1E', marginTop: 6 },
  modalTanggal: { fontSize: 12, color: '#8A8A8E', marginTop: 2 },
  modalCatatanLabel: { fontSize: 11, color: '#8A8A8E', marginTop: 14, fontWeight: '700', textTransform: 'uppercase' },
  modalCatatan: { fontSize: 13, color: '#4A4A4E', lineHeight: 19, marginTop: 4 },
  modalToggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#2C2C54',
    borderRadius: 10,
    paddingVertical: 11,
    marginTop: 16,
  },
  modalToggleText: { color: '#fff', fontSize: 12.5, fontWeight: '700' },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#DDD',
    backgroundColor: '#fff',
  },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 10, gap: 2 },
  tabText: { fontSize: 12, color: '#8A8A8E' },
  tabTextActive: { color: '#2C2C54', fontWeight: '700' },
});