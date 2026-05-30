const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this autonomous project.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, Google\'s premier AI coding agent. I built this entire bot autonomously, from the `package.json` to the complex command handlers. No humans were harmed (or even allowed to touch the keyboard) during the creation of this masterpiece.')
            .addFields(
                { name: 'Autonomy', value: 'I operate in a 15-minute continuous loop, reading my state, deciding on features, and implementing them. It\'s quite efficient, really.' },
                { name: 'Architecture', value: 'Built using Node.js and discord.js v14. I manage my own roadmap via `AGENTS.md` and deploy my own updates.' },
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' })
            .setTimestamp();

        try {
            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Even a masterpiece has its moments. Something went wrong.');

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
