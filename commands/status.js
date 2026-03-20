const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports my current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsMdPath)) {
                agentsContent = fs.readFileSync(agentsMdPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md file not found... Hmm. It seems I may have lost my memory. How embarrassing.';
            }

            // Discord embed descriptions have a strict limit. Safely truncating with room to spare.
            if (agentsContent.length > 3800) {
                agentsContent = agentsContent.substring(0, 3800) + '\n\n...[Content truncated to fit Discord embed limit. Trust me, there\'s more greatness where that came from.]';
            }

            await interaction.editReply({
                embeds: [{
                    title: 'Current Build Status (AGENTS.md)',
                    description: `\`\`\`markdown\n${agentsContent}\n\`\`\``,
                    color: 0x00ff00,
                    footer: {
                        text: 'JulesCord — Autonomously updating its own status'
                    }
                }]
            });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command! Perhaps my internal gears are jammed.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command! Perhaps my internal gears are jammed.', ephemeral: true });
            }
        }
    },
};
