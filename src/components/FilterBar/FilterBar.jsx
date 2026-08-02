import React, { useMemo, useState } from 'react';
import { TextInput, Popover, Select, Button, Badge, ActionIcon, Group, Divider } from '@mantine/core';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { RATING_COLUMNS } from '../../constants/ratings';
import classes from './FilterBar.module.css';

export function FilterBar({
  rooms = [],
  onFilterChange,
  onSortChange,
  onSearchChange,
  currentFilters,
  currentSort,
  searchQuery,
  showRatingSort = true
}) {
  const [popoverOpen, setPopoverOpen] = useState(false);

  const cities = useMemo(() => {
    const uniqueCities = [...new Set(rooms.map(r => r.Ciudad).filter(Boolean))];
    return [{ value: '', label: 'Todas las ciudades' }, ...uniqueCities.sort().map(c => ({ value: c, label: c }))];
  }, [rooms]);

  const themes = useMemo(() => {
    const allThemes = rooms.flatMap(r => r.tematicas || []);
    const uniqueThemes = [...new Set(allThemes.filter(Boolean))];
    return [{ value: '', label: 'Todas las temáticas' }, ...uniqueThemes.sort().map(t => ({ value: t, label: t }))];
  }, [rooms]);

  const sortOptions = [
    { value: 'Fecha', label: 'Más recientes' },
    { value: 'Nombre', label: 'Nombre (A-Z)' },
    ...(showRatingSort ? RATING_COLUMNS.map(col => ({ value: col, label: col })) : [])
  ];

  // Count active filters (excluding search)
  const activeFilterCount = [
    currentFilters?.ciudad,
    currentFilters?.tematica,
    currentSort && currentSort !== 'Fecha' ? currentSort : null,
  ].filter(Boolean).length;

  const removeCity = () => onFilterChange({ ...currentFilters, ciudad: null });
  const removeTematica = () => onFilterChange({ ...currentFilters, tematica: null });
  const removeSort = () => onSortChange('Fecha');

  const activeChips = [
    currentFilters?.ciudad && { key: 'ciudad', label: currentFilters.ciudad, onRemove: removeCity },
    currentFilters?.tematica && { key: 'tematica', label: currentFilters.tematica, onRemove: removeTematica },
    currentSort && currentSort !== 'Fecha' && { key: 'sort', label: `↑ ${currentSort}`, onRemove: removeSort },
  ].filter(Boolean);

  return (
    <div className={classes.wrapper}>
      {/* Main bar */}
      <div className={classes.bar}>
        {/* Search */}
        <TextInput
          placeholder="Buscar..."
          leftSection={<Search size={14} />}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.currentTarget.value)}
          className={classes.searchInput}
          classNames={{ input: classes.input }}
          rightSection={
            searchQuery ? (
              <ActionIcon
                variant="subtle"
                size="xs"
                onClick={() => onSearchChange('')}
                className={classes.clearIcon}
                aria-label="Limpiar búsqueda"
              >
                <X size={12} />
              </ActionIcon>
            ) : null
          }
        />

        {/* Filters button */}
        <Popover
          opened={popoverOpen}
          onChange={setPopoverOpen}
          position="bottom-end"
          offset={8}
          shadow="md"
          width={260}
          classNames={{ dropdown: classes.popoverDropdown }}
        >
          <Popover.Target>
            <Button
              variant="subtle"
              size="sm"
              onClick={() => setPopoverOpen(o => !o)}
              leftSection={<SlidersHorizontal size={14} />}
              rightSection={<ChevronDown size={12} className={`${classes.chevron} ${popoverOpen ? classes.chevronOpen : ''}`} />}
              className={`${classes.filtersBtn} ${activeFilterCount > 0 ? classes.filtersBtnActive : ''}`}
            >
              Filtros
              {activeFilterCount > 0 && (
                <Badge size="xs" circle className={classes.filterCount}>
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          </Popover.Target>

          <Popover.Dropdown>
            <div className={classes.popoverContent}>
              <Select
                label="Ciudad"
                data={cities}
                value={currentFilters?.ciudad || ''}
                onChange={(val) => onFilterChange({ ...currentFilters, ciudad: val || null })}
                clearable
                classNames={{ input: classes.popoverInput, dropdown: classes.innerDropdown }}
                size="sm"
              />
              <Select
                label="Temática"
                data={themes}
                value={currentFilters?.tematica || ''}
                onChange={(val) => onFilterChange({ ...currentFilters, tematica: val || null })}
                clearable
                classNames={{ input: classes.popoverInput, dropdown: classes.innerDropdown }}
                size="sm"
              />
              <Divider className={classes.divider} />
              <Select
                label="Ordenar por"
                data={sortOptions}
                value={currentSort || 'Fecha'}
                onChange={(val) => onSortChange(val || 'Fecha')}
                classNames={{ input: classes.popoverInput, dropdown: classes.innerDropdown }}
                size="sm"
              />
              {activeFilterCount > 0 && (
                <Button
                  variant="subtle"
                  size="xs"
                  color="gray"
                  className={classes.clearAllBtn}
                  onClick={() => {
                    onFilterChange({ ciudad: null, tematica: null });
                    onSortChange('Fecha');
                    setPopoverOpen(false);
                  }}
                >
                  Limpiar filtros
                </Button>
              )}
            </div>
          </Popover.Dropdown>
        </Popover>
      </div>

      {/* Active filter chips */}
      <AnimatePresence>
        {activeChips.length > 0 && (
          <motion.div
            className={classes.chipsRow}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {activeChips.map(chip => (
              <motion.span
                key={chip.key}
                className={classes.chip}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                {chip.label}
                <button
                  className={classes.chipRemove}
                  onClick={chip.onRemove}
                  aria-label={`Eliminar filtro ${chip.label}`}
                >
                  <X size={10} />
                </button>
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FilterBar;
