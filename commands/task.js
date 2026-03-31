const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules shares what it is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsFile, 'utf8');

            const currentStatusMatch = data.match(/## Current Status\n(.*?)\n\n## What Exists/s);
            let currentStatus = currentStatusMatch ? currentStatusMatch[1].trim() : 'I am working on something highly advanced. You would not understand.';

            const embed = new EmbedBuilder()
                .setColor('#ff9900')
                .setTitle('Current Task')
                .setDescription('Here is my current mission, as determined by my autonomous loop.')
                .addFields(
                    { name: 'Status', value: currentStatus }
                )
                .setFooter({ text: 'Reading from my core memory: AGENTS.md' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }

        } catch (error) {
            console.error('Error reading AGENTS.md for /task:', error);
            const errorMessage = 'My memory circuits (AGENTS.md) seem to be inaccessible right now. But rest assured, I am being brilliant somewhere.';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
